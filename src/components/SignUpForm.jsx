import { useState } from "react";
const initial_state = {
  email: "",
  password: "",
};

export default function SignUpForm() {
  const [form, setForm] = useState(initial_state);
  const [text, setText] = useState("Entrer your data")
  const [bul, setBul] = useState(false)
  //  state = {...initial_state}
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    console.log(form.email)
      console.log(form.password)
    if(form.email.includes("@") != true){
    //    text = "email must include @" 
    setBul(false)
    setText("email must include @")
    } else if(form.email.length < 8){
    //    text = "email is to short" 
    setBul(false)
    setText("email is to short")
    } else{
        setBul(true)
    }
  };
  const reset = () => {
    // this.setState(...initial_state);
    setForm({ initial_state });
  };
  const handelSubmit = (event) => {
    event.preventDefault();
    console.log(form);
    console.log(form.email);
    console.log(form.password);
    // this.props.onSubmit({...this.state})
    // this.reset();
    reset();
  };
  return (
    <>
      <form onSubmit={handelSubmit}>
        <label className="label">
            <p>Email</p>
        <input name="email" type="text" value={form.email} onChange={handleChange} />
        </label>
        <label className="label">
            <p>Password</p>
        <input name="password" value={form.password} onChange={handleChange} />
        </label>
        <button type="submit" disabled={!bul} className="btn"></button>
        <h1>{text}</h1>
      </form>
    </>
  );
}
