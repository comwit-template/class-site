"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCheckout, type ItemType } from "@/services/app/state/checkout";
import { useUser } from "@/services/app/state/user";
import { formatMoney } from "@/lib/course";
import { sampleCourse } from "@/lib/course-mode";
import { siteText } from "@/lib/ui-text";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import { Alert } from "@/lib/components/ui/alert";
import { Checkbox } from "@/lib/components/ui/checkbox";
import { Label } from "@/lib/components/ui/label";
import { TextField } from "@/lib/components/ui/text-field";
import { RefundPolicy } from "@/services/app/_components/refund-estimate";
import { CheckoutItem } from "./checkout-item";
import { CheckoutBodyBones } from "./skeleton";

export { CheckoutSkeleton } from "./skeleton";

// `/checkout/course/[id]`·`/checkout/product/[id]` 공용. 읽는 상태: useCheckout quote(.load({ itemType, itemId, couponCode })
// — 쿠폰이 바뀌면 인자가 바뀌어 다시 받는다), checkout, mounted, isSaving, error. useUser me 는 레이아웃이 hydrate 한 것을 그대로 읽는다.
// 흐름: 무료(quote.requiresContact) → 연락처 입력 → prepare({contact}) → free 면 continueUrl 로.
//       유료 → prepare() → mount() 가 `#payment-method`·`#agreement` 에 토스 결제위젯을 그린다 → 결제 진행 → pay().
const submit =
  "mt-6 h-[52px] w-full rounded-full bg-sun px-6 text-[17px] font-bold hover:bg-sun-strong";

export default function Checkout({
  itemType,
  itemId,
}: {
  itemType: ItemType;
  itemId: string;
}) {
  const router = useRouter();
  const me = useUser((state) => state.me.data);
  const [couponInput, setCouponInput] = useState("");
  const [name, setName] = useState(me?.name ?? "");
  const [email, setEmail] = useState(me?.email ?? "");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const checkout = useCheckout((state) => ({
    quote: state.quote.load({ itemType, itemId, couponCode: state.couponCode }),
    couponCode: state.couponCode,
    checkout: state.checkout,
    mounted: state.mounted,
    isSaving: state.isSaving,
    error: state.error,
    actions: state.actions,
  }));
  const quote = checkout.quote;
  const data = quote.data;
  const actions = checkout.actions;

  const backHref = itemType === "course" ? `/courses/${itemId}` : `/products/${itemId}`;
  const continueHref = itemType === "course" ? `/learn/${itemId}` : "/account/products";
  const continueLabel =
    itemType === "course" ? siteText.pages["learn"] : siteText.pages["my-products"];

  // 화면을 떠나면 준비된 주문·위젯을 비운다(다른 상품 결제에 옛 주문이 섞이지 않도록).
  // actions 는 ref 로 들고 있어 재렌더마다 cleanup 이 돌아 위젯을 지우는 일이 없다.
  const actionsRef = useRef(actions);
  useEffect(() => {
    actionsRef.current = actions;
  }, [actions]);
  useEffect(() => () => actionsRef.current.clear(), []);

  const requiresContact = !!data?.requiresContact;
  const contactReady = !requiresContact || (name.trim() !== "" && email.trim() !== "");

  const startPayment = async () => {
    const prepared = await actions.prepare({
      itemType,
      itemId,
      contact: requiresContact
        ? { name: name.trim(), email: email.trim(), phone: phone.trim(), consent }
        : null,
    });
    if (!prepared) return;
    if (prepared.free) {
      router.push(prepared.continueUrl);
      return;
    }
    await actions.mount();
  };

  return (
    <main className="app-body wrap pt-5 md:pt-12">
      <h1 className="text-[22px] font-bold tracking-tight md:text-[28px]">
        {siteText.pages["checkout"]}
      </h1>

      {quote.isError ? (
        // 쿠폰 형식 오류(4자 미만·허용 외 문자)는 서버 검증에서 바로 던지므로 여기로 온다. 쿠폰을 지워 되돌릴 수 있어야 한다.
        <div className="mt-8 flex flex-col items-start gap-3">
          <p className="text-body text-destructive">{quote.error}</p>
          {checkout.couponCode ? (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setCouponInput("");
                actions.setCoupon("");
              }}
            >
              쿠폰 지우기
            </Button>
          ) : (
            <Button asChild variant="outline">
              <Link href={sampleCourse ? "/courses" : "/login"}>
                {siteText.pages[sampleCourse ? "courses" : "login"]}
              </Link>
            </Button>
          )}
        </div>
      ) : quote.isLoading || !data ? (
        <CheckoutBodyBones />
      ) : (
        <div className="mt-6 grid items-start gap-8 md:mt-9 md:grid-cols-[minmax(0,1fr)_400px] md:gap-16">
          <CheckoutItem itemType={itemType} itemId={itemId} title={data.itemTitle} />

          <div>
            <dl className="grid grid-cols-[1fr_auto] gap-y-2.5 text-body">
              <dt className="text-soft-foreground">{itemType === "course" ? "수강료" : "상품 금액"}</dt>
              <dd className="text-right">{data.listPriceLabel}</dd>
              {data.discount ? (
                <>
                  <dt className="text-soft-foreground">할인</dt>
                  <dd className="text-right">−{formatMoney(data.discount)}</dd>
                </>
              ) : null}
              {data.couponDiscount ? (
                <>
                  <dt className="text-soft-foreground">쿠폰 {data.couponCode}</dt>
                  <dd className="text-right">−{data.couponDiscountLabel}</dd>
                </>
              ) : null}
              <dt className="border-t border-border pt-4 text-[17px] font-semibold">
                {sampleCourse ? "합계" : "결제 금액"}
              </dt>
              <dd className="border-t border-border pt-4 text-right text-[22px] font-bold tracking-tight">
                {data.totalLabel}
              </dd>
            </dl>

            {data.alreadyEnrolled ? (
              <div className="mt-6">
                <p className="text-body font-medium">
                  {data.itemType === "course"
                    ? "이미 수강 중인 클래스입니다."
                    : "이미 신청한 묶음입니다."}
                </p>
                <Button asChild variant="plain" size="none" className={submit}>
                  <Link href={continueHref}>{continueLabel}</Link>
                </Button>
              </div>
            ) : (
              <>
                {/* 쿠폰은 항상 보인다. 쿠폰으로 0원이 되어 requiresContact 로 바뀌어도 제거해 되돌릴 수 있어야 한다. */}
                <section className="mt-6" hidden={sampleCourse}>
                  <div className="flex gap-2">
                    <Input
                      placeholder="쿠폰 코드"
                      aria-label="쿠폰 코드"
                      className="h-11"
                      value={couponInput}
                      onChange={(event) => setCouponInput(event.target.value)}
                      disabled={checkout.mounted}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="h-11"
                      disabled={checkout.mounted || checkout.isSaving}
                      onClick={() => actions.setCoupon(couponInput)}
                    >
                      적용
                    </Button>
                  </div>
                  {data.couponError ? (
                    <p className="mt-2 text-body-sm text-destructive">{data.couponError}</p>
                  ) : null}
                </section>

                {requiresContact ? (
                  // 무료 신청: 결제 없이 연락처(리드)를 받아 바로 개설한다. 형식 검증은 서버(leadContactSchema)가 한다.
                  <section className="mt-8 flex flex-col gap-4">
                    <h2 className="text-title-lg">신청하는 사람</h2>
                    <TextField label="이름" required>
                      <Input
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        autoComplete="name"
                      />
                    </TextField>
                    <TextField label="이메일" required>
                      <Input
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        autoComplete="email"
                      />
                    </TextField>
                    <TextField label="연락처">
                      <Input
                        type="tel"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder="010-0000-0000"
                        autoComplete="tel"
                      />
                    </TextField>
                    <Label className="font-normal">
                      <Checkbox
                        checked={consent}
                        onCheckedChange={(checked) => setConsent(checked)}
                      />
                      안내 메일·문자 수신 동의
                    </Label>
                  </section>
                ) : null}

                <RefundPolicy lines={data.refundPolicy} />

                {checkout.error ? (
                  <Alert tone="destructive" className="mt-6">
                    {checkout.error}
                  </Alert>
                ) : null}

                {sampleCourse ? (
                  <p className="mt-4 text-body break-keep text-soft-foreground">
                    실제 수강 신청이나 결제는 없습니다. 체험 내역과 진도는 이 브라우저에만 저장합니다.
                  </p>
                ) : null}
                {!checkout.mounted ? (
                  <Button
                    type="button"
                    variant="plain"
                    size="none"
                    className={submit}
                    disabled={checkout.isSaving || !contactReady}
                    onClick={startPayment}
                  >
                    {sampleCourse ? "수강 체험 시작하기" : data.isFree ? "무료 신청하기" : "결제 수단 선택하기"}
                  </Button>
                ) : null}
                {/* 토스 결제위젯 컨테이너. mount() 가 그리기 전엔 비어 있다(항상 렌더). */}
                <div id="payment-method" />
                <div id="agreement" />
                {checkout.mounted && checkout.checkout ? (
                  <Button
                    type="button"
                    variant="plain"
                    size="none"
                    className={submit}
                    disabled={checkout.isSaving}
                    onClick={() => actions.pay()}
                  >
                    {data.totalLabel} 결제하기
                  </Button>
                ) : null}
              </>
            )}
            <p className="mt-6 text-center text-body-sm">
              <Link href={backHref} className="underline underline-offset-4">
                {itemType === "course" ? "클래스 다시 보기" : "상품 다시 보기"}
              </Link>
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
