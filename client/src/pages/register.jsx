import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
const dotPatternStyle = {
  backgroundImage: "radial-gradient(rgba(154, 104, 72, 0.14) 1px, transparent 1px)",
  backgroundSize: "22px 22px",
};

const espressoPanelStyle = {
  background:
    "radial-gradient(circle at 82% 16%, rgba(196, 139, 98, 0.28) 0%, transparent 46%), radial-gradient(circle at 14% 86%, rgba(154, 104, 72, 0.34) 0%, transparent 50%), linear-gradient(205deg, #352820 0%, #2F241D 48%, #221914 100%)",
};

function getPasswordStrength(value) {
  if (!value) return { score: 0, label: "Min. 8 characters", color: "#9A8A7E" };
  if (value.length < 8) {
    return { score: 1, label: "At least 8 characters", color: "#B84A39" };
  }

  let score = 1;
  if (value.length >= 12) score++;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
  if (/\d/.test(value) || /[^A-Za-z0-9]/.test(value)) score++;

  const levels = [
    { label: "Fair", color: "#C68B43" },
    { label: "Fair", color: "#C68B43" },
    { label: "Good", color: "#9A6848" },
    { label: "Strong", color: "#3A6B4A" },
  ];

  return { score, ...levels[score - 1] };
}

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const strength = getPasswordStrength(formData.password);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(formData);
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={dotPatternStyle}
      className="!relative !min-h-[85vh] !flex !items-center !justify-center !bg-[#FAF7F0] !px-4 sm:!px-8 !py-10 sm:!py-14 !overflow-hidden"
    >
      {/* Subtle warm ambient glows */}
      <div className="!pointer-events-none !absolute !-top-24 !-right-20 !w-72 !h-72 !rounded-full !bg-[#E7D7B4]/45 !blur-3xl" />
      <div className="!pointer-events-none !absolute !-bottom-24 !-left-16 !w-80 !h-80 !rounded-full !bg-[#9A6848]/15 !blur-3xl" />

      {/* Mirrored Split Card */}
      <div className="!relative !w-full !max-w-[960px] !bg-white !rounded-[26px] !shadow-[0_24px_65px_-16px_rgba(47,36,29,0.20)] !border !border-[#E7D7B4]/70 !overflow-hidden !grid !grid-cols-1 lg:!grid-cols-12">

        {/* Compact Mobile Brand Banner */}
        <div
          style={espressoPanelStyle}
          className="lg:!hidden !px-6 !py-5 !flex !items-center !justify-between !text-[#FAF7F0]"
        >
          <div>
            <p className="!text-xs !tracking-[0.2em] !uppercase !text-[#D9B68C] !font-semibold">
              Join Readora
            </p>
            <p className="!font-serif !text-lg !font-bold !mt-0.5">
              Read more. Own less clutter.
            </p>
          </div>
          <div className="!w-10 !h-10 !rounded-xl !bg-[#FAF7F0]/10 !border !border-[#E7D7B4]/20 !flex !items-center !justify-center">
            <svg className="!w-5 !h-5 !text-[#E7D7B4]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.25v13m0-13C10.8 5.47 9.25 5 7.5 5S4.17 5.47 3 6.25v13C4.17 18.47 5.75 18 7.5 18s3.33.47 4.5 1.25m0-13C13.17 5.47 14.75 5 16.5 5c1.75 0 3.33.47 4.5 1.25v13C19.83 18.47 18.25 18 16.5 18c-1.75 0-3.33.47-4.5 1.25" />
            </svg>
          </div>
        </div>

        {/* Left Form Panel */}
        <section className="lg:!col-span-7 !p-7 sm:!p-11 lg:!p-12 !flex !flex-col !justify-center !bg-white">
          <div className="!max-w-[410px] !w-full !mx-auto">

            {/* Header */}
            <div className="!mb-7">
              <div className="!flex !items-center !gap-2 !mb-3">
                <span className="!w-5 !h-[2px] !rounded-full !bg-[#9A6848]" />
                <p className="!text-xs !tracking-[0.22em] !font-semibold !text-[#9A6848] !uppercase">
                  Start Your Reading Journey
                </p>
              </div>

              <h1 className="!font-serif !text-[32px] !leading-tight !font-bold !text-[#2F241D] !mb-2">
                Join Readora.
              </h1>

              <p className="!text-sm !text-[#7A6B60]">
                Create your account and start renting books.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="!space-y-4" autoComplete="off">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="register-name"
                  className="!block !text-sm !font-medium !text-[#2F241D] !mb-1.5"
                >
                  Full Name
                </label>
                <div className="!relative group">
                  <span className="!pointer-events-none !absolute !inset-y-0 !left-0 !pl-3.5 !flex !items-center !text-[#9A8A7E] group-focus-within:!text-[#9A6848] !transition">
                    <svg className="!w-[18px] !h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </span>
                  <input
                    id="register-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="!w-full !pl-11 !pr-4 !py-3 !text-sm !bg-[#FCF9F3] !text-[#2F241D] placeholder:!text-[#A89A8E] !border !border-[#E7D7B4] !rounded-xl !outline-none focus:!bg-white focus:!border-[#9A6848] focus:!ring-4 focus:!ring-[#9A6848]/15 !transition"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="register-email"
                  className="!block !text-sm !font-medium !text-[#2F241D] !mb-1.5"
                >
                  Email Address
                </label>
                <div className="!relative group">
                  <span className="!pointer-events-none !absolute !inset-y-0 !left-0 !pl-3.5 !flex !items-center !text-[#9A8A7E] group-focus-within:!text-[#9A6848] !transition">
                    <svg className="!w-[18px] !h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l9 6 9-6M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z" />
                    </svg>
                  </span>
                  <input
                    id="register-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    autoComplete="off"
                    onChange={handleChange}
                    required
                    className="!w-full !pl-11 !pr-4 !py-3 !text-sm !bg-[#FCF9F3] !text-[#2F241D] placeholder:!text-[#A89A8E] !border !border-[#E7D7B4] !rounded-xl !outline-none focus:!bg-white focus:!border-[#9A6848] focus:!ring-4 focus:!ring-[#9A6848]/15 !transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="!flex !items-center !justify-between !mb-1.5">
                  <label
                    htmlFor="register-password"
                    className="!block !text-sm !font-medium !text-[#2F241D]"
                  >
                    Password
                  </label>
                  <span
                    style={{ color: strength.color }}
                    className="!text-xs !font-medium !transition-colors"
                  >
                    {strength.label}
                  </span>
                </div>
                <div className="!relative group">
                  <span className="!pointer-events-none !absolute !inset-y-0 !left-0 !pl-3.5 !flex !items-center !text-[#9A8A7E] group-focus-within:!text-[#9A6848] !transition">
                    <svg className="!w-[18px] !h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </span>
                  <input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                    minLength={8}
                    className="!w-full !pl-11 !pr-11 !py-3 !text-sm !bg-[#FCF9F3] !text-[#2F241D] placeholder:!text-[#A89A8E] !border !border-[#E7D7B4] !rounded-xl !outline-none focus:!bg-white focus:!border-[#9A6848] focus:!ring-4 focus:!ring-[#9A6848]/15 !transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="!absolute !inset-y-0 !right-0 !pr-3.5 !flex !items-center !text-[#9A8A7E] hover:!text-[#2F241D] !transition !cursor-pointer !bg-transparent !border-0"
                  >
                    {showPassword ? (
                      <svg className="!w-[18px] !h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="!w-[18px] !h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>

                {/* 4-segment strength bar */}
                <div className="!mt-2 !grid !grid-cols-4 !gap-1.5" aria-hidden="true">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      style={{
                        backgroundColor:
                          step <= strength.score ? strength.color : "#EFE7D6",
                      }}
                      className="!h-1 !rounded-full !transition-colors !duration-200"
                    />
                  ))}
                </div>
              </div>

              {/* Error Alert */}
              {error && (
                <div className="!flex !items-start !gap-2.5 !text-sm !text-[#A63A2E] !bg-[#FDF2F0] !border !border-[#F2CFC9] !p-3.5 !rounded-xl">
                  <svg className="!w-[18px] !h-[18px] !shrink-0 !mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="group !mt-5 !w-full !flex !items-center !justify-center !gap-2 !bg-[#2F241D] !text-[#FAF7F0] !py-3.5 !px-6 !rounded-xl !text-sm !font-semibold !shadow-[0_10px_24px_-8px_rgba(47,36,29,0.55)] hover:!bg-[#9A6848] active:!scale-[0.99] !transition !duration-200 disabled:!opacity-60 disabled:!cursor-not-allowed !cursor-pointer"
              >
                {loading ? (
                  <>
                    <svg className="!w-4 !h-4 !animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="!opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                      <path className="!opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z" />
                    </svg>
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <svg
                      className="!w-4 !h-4 !transition-transform !duration-200 group-hover:!translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
                    </svg>
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="!relative !my-6 !flex !items-center">
              <div className="!flex-grow !border-t !border-[#E7D7B4]/80" />
              <span className="!px-3 !text-xs !tracking-[0.14em] !uppercase !font-medium !text-[#9A8A7E]">
                Already a member?
              </span>
              <div className="!flex-grow !border-t !border-[#E7D7B4]/80" />
            </div>

            {/* Secondary Login CTA */}
            <Link
              to="/login"
              className="!w-full !flex !items-center !justify-center !gap-2 !py-3 !px-5 !rounded-xl !border !border-[#E7D7B4] !bg-[#FCF9F3] !text-sm !font-semibold !text-[#2F241D] hover:!border-[#9A6848] hover:!text-[#9A6848] hover:!bg-[#FAF3E6] !transition !duration-200"
            >
              Login to Your Account
            </Link>

          </div>
        </section>

        {/* Right Editorial Visual Panel (Desktop) */}
        <aside
          style={espressoPanelStyle}
          className="!hidden lg:!flex lg:!col-span-5 !text-[#FAF7F0] !p-10 !flex-col !justify-between !relative !overflow-hidden"
        >
          {/* Decorative line art */}
          <svg
            className="!pointer-events-none !absolute !-left-16 !-bottom-14 !w-72 !h-72 !text-[#E7D7B4]/10"
            viewBox="0 0 200 200"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <circle cx="100" cy="100" r="88" />
            <circle cx="100" cy="100" r="64" />
            <circle cx="100" cy="100" r="40" />
            <path d="M12 100h176M100 12v176" opacity="0.4" />
          </svg>

          {/* Top eyebrow */}
          <div className="!relative !z-10 !flex !items-center !gap-2.5">
            <span className="!w-6 !h-[1.5px] !bg-[#D9B68C]" />
            <span className="!text-xs !tracking-[0.22em] !font-semibold !text-[#E7D7B4] !uppercase">
              How Renting Works
            </span>
          </div>

          {/* Headline & 3-Step Rental Card */}
          <div className="!relative !z-10 !my-9 !space-y-7">
            <div className="!space-y-3">
              <h2 className="!font-serif !text-[30px] !leading-[1.22] !font-bold !text-[#FAF7F0]">
                Read more. Own less clutter.
              </h2>
              <p className="!text-sm !leading-relaxed !text-[#E7D7B4]/80">
                Browse handpicked titles, rent at your own pace, and swap into
                your next story whenever you&apos;re ready.
              </p>
            </div>

            <div className="!relative !rounded-2xl !bg-[#FAF7F0]/[0.08] !border !border-[#E7D7B4]/20 !backdrop-blur-sm !p-5 !space-y-4 !shadow-xl">
              {[
                {
                  step: "01",
                  title: "Pick your next read",
                  desc: "Explore curated genres and reader favorites.",
                },
                {
                  step: "02",
                  title: "Rent at your pace",
                  desc: "Keep books while you finish every chapter.",
                },
                {
                  step: "03",
                  title: "Return & swap",
                  desc: "Send it back and queue up a fresh story.",
                },
              ].map((item) => (
                <div key={item.step} className="!flex !items-start !gap-3.5">
                  <span className="!shrink-0 !w-7 !h-7 !rounded-lg !bg-[#D9B68C]/20 !border !border-[#D9B68C]/40 !flex !items-center !justify-center !text-xs !font-semibold !text-[#E7D7B4]">
                    {item.step}
                  </span>
                  <div>
                    <p className="!text-sm !font-semibold !text-[#FAF7F0]">
                      {item.title}
                    </p>
                    <p className="!text-xs !text-[#E7D7B4]/75 !mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom feature highlights */}
          <div className="!relative !z-10 !pt-5 !border-t !border-[#E7D7B4]/15 !grid !grid-cols-3 !gap-2 !text-xs !text-[#E7D7B4]/85">
            <div className="!flex !flex-col !gap-1">
              <svg className="!w-4 !h-4 !text-[#D9B68C]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.25v13m0-13C10.8 5.47 9.25 5 7.5 5S4.17 5.47 3 6.25v13C4.17 18.47 5.75 18 7.5 18s3.33.47 4.5 1.25m0-13C13.17 5.47 14.75 5 16.5 5c1.75 0 3.33.47 4.5 1.25v13C19.83 18.47 18.25 18 16.5 18c-1.75 0-3.33.47-4.5 1.25" />
              </svg>
              <span className="!font-medium !text-[#FAF7F0]">Easy Rentals</span>
            </div>
            <div className="!flex !flex-col !gap-1">
              <svg className="!w-4 !h-4 !text-[#D9B68C]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l2.2 5.4L20 9l-4.4 3.8 1.4 5.7L12 15.4 7 18.5l1.4-5.7L4 9l5.8-.6L12 3z" />
              </svg>
              <span className="!font-medium !text-[#FAF7F0]">Curated Picks</span>
            </div>
            <div className="!flex !flex-col !gap-1">
              <svg className="!w-4 !h-4 !text-[#D9B68C]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              <span className="!font-medium !text-[#FAF7F0]">Personal Lists</span>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}

export default Register;