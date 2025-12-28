// import { useSignUp, useSignIn } from "@clerk/clerk-react";
// import { useState } from "react";

// export default function EmailOtp() {
//   const { signUp, isLoaded: signUpLoaded } = useSignUp();
//   const { signIn, isLoaded: signInLoaded } = useSignIn();

//   const [email, setEmail] = useState("");
//   const [otp, setOtp] = useState("");
//   const [step, setStep] = useState("email");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   if (!signUpLoaded || !signInLoaded) return null;

//   const sendOtp = async () => {
//     setLoading(true);
//     setError("");

//     try {
//       await signUp.create({ emailAddress: email });
//       await signUp.prepareEmailAddressVerification({
//         strategy: "email_code",
//       });
//       setStep("otp");
//     } catch (err) {
//       if (err.errors?.[0]?.code === "form_identifier_exists") {
//         await signIn.create({
//           identifier: email,
//           strategy: "email_code",
//         });
//         setStep("otp");
//       } else {
//         setError(err.errors?.[0]?.message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const verifyOtp = async () => {
//     setLoading(true);
//     setError("");

//     try {
//       const result =
//         signUp.status === "complete"
//           ? await signIn.attemptFirstFactor({
//               strategy: "email_code",
//               code: otp,
//             })
//           : await signUp.attemptEmailAddressVerification({ code: otp });

//       if (result.status === "complete") {
//         // Clerk auto login
//       }
//     } catch (err) {
//       setError(err.errors?.[0]?.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>
//         <h2>Email Login</h2>

//         {step === "email" && (
//           <>
//             <input
//               style={styles.input}
//               type="email"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//             <button style={styles.button} onClick={sendOtp} disabled={loading}>
//               {loading ? "Sending OTP..." : "Send OTP"}
//             </button>
//           </>
//         )}

//         {step === "otp" && (
//           <>
//             <input
//               style={styles.input}
//               placeholder="Enter OTP"
//               value={otp}
//               onChange={(e) => setOtp(e.target.value)}
//             />
//             <button style={styles.button} onClick={verifyOtp} disabled={loading}>
//               {loading ? "Verifying..." : "Verify OTP"}
//             </button>

//             <button style={styles.link} onClick={() => setStep("email")}>
//               Change Email
//             </button>
//           </>
//         )}

//         {error && <p style={styles.error}>{error}</p>}
//       </div>
//     </div>
//   );
// }

// /* 🔽 🔽 🔽 THIS WAS MISSING 🔽 🔽 🔽 */
// const styles = {
//   container: {
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     background: "#f3f4f6",
//   },
//   card: {
//     background: "#fff",
//     padding: "30px",
//     borderRadius: "8px",
//     width: "320px",
//     textAlign: "center",
//     boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//   },
//   input: {
//     width: "100%",
//     padding: "10px",
//     marginBottom: "12px",
//     borderRadius: "5px",
//     border: "1px solid #ccc",
//   },
//   button: {
//     width: "100%",
//     padding: "10px",
//     background: "#4f46e5",
//     color: "#fff",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer",
//   },
//   link: {
//     marginTop: "10px",
//     background: "none",
//     border: "none",
//     color: "#4f46e5",
//     cursor: "pointer",
//   },
//   error: {
//     color: "red",
//     marginTop: "10px",
//   },
// };






















// import { useState } from "react";
// import { useSignUp, useSignIn, useClerk } from "@clerk/clerk-react";

// export default function EventLogin() {
//   const { signUp } = useSignUp();
//   const { signIn } = useSignIn();
//   const { setActive } = useClerk();

//   const [email, setEmail] = useState("");
//   const [username, setUsername] = useState("");
//   const [otp, setOtp] = useState("");
//   const [step, setStep] = useState("EMAIL"); // EMAIL | OTP
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   /* ---------------- SEND OTP ---------------- */
//   const sendOtp = async () => {
//     setLoading(true);
//     setError("");

//     try {
//       await signUp.create({ emailAddress: email });

//       await signUp.prepareEmailAddressVerification({
//         strategy: "email_code",
//       });

//       setStep("OTP");
//     } catch {
//       try {
//         await signIn.create({ identifier: email });
//         await signIn.prepareFirstFactor({
//           strategy: "email_code",
//         });
//         setStep("OTP");
//       } catch (err) {
//         setError(err.errors?.[0]?.message || "Failed to send OTP");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ---------------- VERIFY OTP ---------------- */
//   const verifyOtp = async () => {
    
//     setLoading(true);
//     setError("");
    
//     try {
      
//       // New user
//       if (signUp.verifications.emailAddress?.status === "pending") {
//         const res = await signUp.attemptEmailAddressVerification({
//           code: otp,
//         });
        
//         console.log("Hi 1");

//         if (username) {
//           await signUp.update({ username });
//         }
//         console.log("Hi 2");

//         await setActive({ session: res.createdSessionId });
//         console.log("Hi 3");

//         await fetch("http://localhost:3000/api/register", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ email, username }),
//         });
//         console.log("Hi 4");
//       }
//       // Existing user
//       else {
//         console.log("Existing user flow: ",email,"\nOtp: ",otp);
//         const res = await signIn.attemptFirstFactor({
//           strategy: "email_code",
//           // identifier: email,
//           code: otp,
//         });
//         console.log("Existing user sign-in response: ",res);
//         console.log("Hi 5");
//         await setActive({ session: res.createdSessionId });
//       }
//     } catch (err) {
//       setError(err.errors?.[0]?.message || "Invalid OTP");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <div style={styles.card}>
//         {/* EVENT IMAGE */}
//         <img
//           src="https://images.unsplash.com/photo-1515165562835-c4cce51b7c86"
//           alt="event"
//           style={styles.banner}
//         />

//         {/* EVENT DETAILS */}
//         <h1 style={styles.title}>Tech Conference 2025</h1>
//         <p style={styles.organizer}>Organized by Event_Organizer</p>

//         {/* EMAIL STEP */}
//         {step === "EMAIL" && (
//           <>
//             <input
//               style={styles.input}
//               placeholder="Your Name"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//             />

//             <input
//               style={styles.input}
//               placeholder="Email address"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />

//             <button style={styles.button} onClick={sendOtp} disabled={loading}>
//               {loading ? "Sending OTP..." : "Continue"}
//             </button>
//           </>
//         )}

//         {/* OTP STEP */}
//         {step === "OTP" && (
//           <>
//             <p style={styles.info}>
//               OTP sent to <b>{email}</b>
//             </p>

//             <input
//               style={styles.input}
//               placeholder="Enter OTP"
//               value={otp}
//               onChange={(e) => setOtp(e.target.value)}
//             />

//             <button
//               style={styles.button}
//               onClick={verifyOtp}
//               disabled={loading}
//             >
//               {loading ? "Verifying..." : "Verify & Join Event"}
//             </button>

//             <p
//               style={styles.link}
//               onClick={() => {
//                 setStep("EMAIL");
//                 setOtp("");
//               }}
//             >
//               Change Email
//             </p>
//           </>
//         )}

//         {error && <p style={styles.error}>{error}</p>}
//       </div>
//     </div>
//   );
// }

// /* ---------------- STYLES ---------------- */
// const styles = {
//   page: {
//     minHeight: "100vh",
//     background: "linear-gradient(135deg,#6a11cb,#2575fc)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   card: {
//     width: 420,
//     background: "#fff",
//     borderRadius: 16,
//     padding: 20,
//     textAlign: "center",
//   },
//   banner: {
//     width: "100%",
//     height: 160,
//     objectFit: "cover",
//     borderRadius: 12,
//   },
//   title: {
//     marginTop: 16,
//     fontSize: 26,
//   },
//   organizer: {
//     color: "#666",
//     marginBottom: 20,
//   },
//   input: {
//     width: "100%",
//     padding: 12,
//     marginBottom: 12,
//     borderRadius: 8,
//     border: "1px solid #ddd",
//   },
//   button: {
//     width: "100%",
//     padding: 12,
//     background: "#4f46e5",
//     color: "#fff",
//     border: "none",
//     borderRadius: 8,
//     fontSize: 16,
//     cursor: "pointer",
//   },
//   info: {
//     marginBottom: 10,
//     color: "#333",
//   },
//   link: {
//     marginTop: 12,
//     color: "#4f46e5",
//     cursor: "pointer",
//     fontSize: 14,
//   },
//   error: {
//     color: "red",
//     marginTop: 10,
//   },
// };















import { useState } from "react";
import {
  useSignIn,
  useSignUp,
  useClerk,
  useUser,
} from "@clerk/clerk-react";
import styles from "./email_otp.module.css";

export default function EventLogin() {
  const { signIn, isLoaded: signInLoaded } = useSignIn();
  const { signUp, isLoaded: signUpLoaded } = useSignUp();
  const { setActive } = useClerk();
  const { user } = useUser();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("EMAIL");
  const [flow, setFlow] = useState(null); // SIGN_IN | SIGN_UP
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* ---------------- SEND OTP ---------------- */
  const sendOtp = async () => {
    setLoading(true);
    setError("");

    try {
      if (!email) throw new Error("Email required");

      // 🔹 TRY SIGN IN FIRST
      try {
        if (!signInLoaded) return;

        await signIn.create({ identifier: email });
        await signIn.prepareFirstFactor({ strategy: "email_code" });

        setFlow("SIGN_IN");
        setStep("OTP");
        return;
      } catch (signInErr) {
        // Ignore → fallback to sign-up
      }

      // 🔹 FALLBACK TO SIGN UP
      if (!signUpLoaded) return;

      await signUp.create({ emailAddress: email });
      await signUp.prepareEmailAddressVerification({
        strategy: "email_code",
      });

      setFlow("SIGN_UP");
      setStep("OTP");
    } catch (err) {
      setError(err.errors?.[0]?.message || err.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- VERIFY OTP ---------------- */
  const verifyOtp = async () => {
    setLoading(true);
    setError("");

    try {
      if (!otp || otp.length !== 6) {
        throw new Error("OTP must be 6 digits");
      }

      /* -------- SIGN IN -------- */
      if (flow === "SIGN_IN") {
        const res = await signIn.attemptFirstFactor({
          strategy: "email_code",
          code: otp,
        });

        await setActive({ session: res.createdSessionId });
      }

      /* -------- SIGN UP -------- */
      if (flow === "SIGN_UP") {
        const res = await signUp.attemptEmailAddressVerification({
          code: otp,
        });

        await setActive({ session: res.createdSessionId });

        // Optional username
        if (user && !user.username) {
          await user.update({
            username: email.split("@")[0],
          });
        }
      }

      window.open("/", '_blank', 'noopener,noreferrer');
    } catch (err) {
      setError(err.errors?.[0]?.message || err.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Email OTP Login</h1>

        {step === "EMAIL" && (
          <>
            <input
              className={styles.input}
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              className={styles.button}
              onClick={sendOtp}
              disabled={loading}
            >
              {loading ? "Sending OTP..." : "Continue"}
            </button>
          </>
        )}

        {step === "OTP" && (
          <>
            <p className={styles.info}>
              OTP sent to <b>{email}</b>
            </p>

            <input
              className={styles.input}
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button
              className={styles.button}
              onClick={verifyOtp}
              disabled={loading}
            >
              {loading ? "Verifying..." : "Login"}
            </button>
          </>
        )}

        {error && <p className={styles.error}>{error}</p>}
      </div>
    </div>
  );
}
