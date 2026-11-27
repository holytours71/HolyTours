import { CONTACT } from "../data/siteData";

export default function TopBar() {
  return (
    <div className="top">
      <div className="wrap">
        <span>Car and bus rental in Nagpur</span>
        <span>24/7 trip desk: <a href="#contact">{CONTACT.phone}</a></span>
      </div>
    </div>
  );
}
