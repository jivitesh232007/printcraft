import { useState } from "react";

import Input from "../ui/Input";
import TextArea from "../ui/TextArea";
import Button from "../ui/Button";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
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

    alert("Message sent successfully!");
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
        label="Email"
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
      />

      <Input
        label="Subject"
        name="subject"
        value={form.subject}
        onChange={handleChange}
      />

      <TextArea
        label="Message"
        name="message"
        value={form.message}
        onChange={handleChange}
      />

      <Button type="submit">
        Send Message
      </Button>
    </form>
  );
}