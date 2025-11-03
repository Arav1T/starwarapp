
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "../App";
import { AuthProvider } from "../context/AuthContext";
import { BrowserRouter } from "react-router-dom";



describe("Modal integration", () => {
  it("can open modal when clicking first card (smoke)", async () => {
    render(
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    );

   
    const email = await screen.findByLabelText(/Email/i);
    const pass = screen.getByLabelText(/Password/i);
    fireEvent.change(email, { target: { value: "user@test.com" } });
    fireEvent.change(pass, { target: { value: "123456" } });
    fireEvent.click(screen.getByText(/Sign in/i));


    await waitFor(() => expect(screen.queryByText(/Loading/i)).toBeNull(), {
      timeout: 5000,
    });


    const first = await screen.findAllByRole("heading");
    if (first.length > 0) {
      fireEvent.click(first[0]);

      const close =await screen.findByRole("button", { name: /x/i })
      expect(close).toBeTruthy();
    }
  });
});
