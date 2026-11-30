export function PassIndicator({ included }: { included: boolean }) {
  return <span className="pass-indicator" data-included={included}><span aria-hidden="true" />{included ? "Included in the Discovery Visitor Pass" : "Not part of the Discovery Visitor Pass"}</span>;
}
