import { useState, type FormEvent } from "react";

export const SubscriptionForm = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
  };

  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubscribe}>
      <label htmlFor="newsletter" className="text-lg text-white font-medium">
        Fique por dentro das novidades de hardware e ofertas exclusivas.
      </label>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          id="newsletter"
          name="newsletter"
          autoComplete="email"
          required
          placeholder="email@email.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setSubscribed(false);
          }}
          className="rounded-[30px] bg-white py-3 px-5 placeholder-border-alt text-black flex-1 min-h-11 focus:outline-none focus:ring-2 focus:ring-accent"
        />

        <button
          type="submit"
          className="rounded-[30px] bg-primary hover:bg-accent text-white px-6 py-3 min-h-11 font-medium transition-colors cursor-pointer"
        >
          Receber novidades
        </button>
      </div>

      <p role="status" className="min-h-6 text-sm text-gray-light">
        {subscribed ? "Inscrição simulada com sucesso. Esta loja é uma demonstração." : ""}
      </p>
    </form>
  );
};
