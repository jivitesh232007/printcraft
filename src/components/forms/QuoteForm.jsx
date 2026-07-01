import { useState } from "react";

import Button from "../ui/Button";
import Input from "../ui/Input";
import TextArea from "../ui/TextArea";

export default function QuoteForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    quantity: "",
    message: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log(form);

    alert("Quote request submitted!");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <Input
        label="Full Name"
        name="name"
        value={form.name}
        onChange={handleChange}
      />

      <Input
        label="Company Name"
        name="company"
        value={form.company}
        onChange={handleChange}
      />

      <Input
        label="Email"
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
      />

      <Input
        label="Phone"
        name="phone"
        value={form.phone}
        onChange={handleChange}
      />

      <Input
        label="Service Required"
        name="service"
        value={form.service}
        onChange={handleChange}
      />

      <Input
        label="Quantity"
        name="quantity"
        value={form.quantity}
        onChange={handleChange}
      />

      <TextArea
        label="Project Details"
        name="message"
        value={form.message}
        onChange={handleChange}
      />

      <Button type="submit">
        Request Quote
      </Button>
    </form>
  );
}