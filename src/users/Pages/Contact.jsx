import React from 'react'
import Header from '../Components/Header'
import { Button } from "flowbite-react";
import { HiMail } from "react-icons/hi";
import { Label, Textarea , TextInput} from "flowbite-react";
import Pagefooter from '../../components/Pagefooter'

function Contact() {
  return (
    <div>
      <Header/>
      <section className='mt-20'>
        <div>
          <p className='text-center text-4xl'>Contact</p>
          <p className='text-justify px-10 py-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Est architecto ab quasi. Maiores expedita velit nobis necessitatibus iure vero provident, repellendus natus unde voluptate earum praesentium labore inventore quod dignissimos?</p>

        </div>

      </section>
      <section>
        <div className="flex justify-around mt-5">
          <div><p>Kakkand,kochi</p></div>
          <div>+91 454785263</div>
          <div>Bookworld@gmail.com</div>
        </div>
      </section>
<div className="flex">
  <div className='basis-180 p-10 rounded'>
<form className="bg-cyan-100 p-10">
    <div className="max-w-md">
      <div className="mb-2 block">
        <Label htmlFor="name">Your name</Label>
      </div>
      <TextInput id="name" type="text" icon={HiMail} placeholder="john day" required />
    </div>
  <div className="max-w-md">
      <div className="mb-2 block">
        <Label htmlFor="email4">Your email</Label>
      </div>
      <TextInput id="email4" type="email" icon={HiMail} placeholder="name@flowbite.com" required />
    </div>
      <div className="max-w-md">
      <div className="mb-2 block">
        <Label htmlFor="comment">Your message</Label>
      </div>
      <Textarea id="comment" placeholder="Leave a comment..." required rows={4} />
   
    </div>
         <Button className=" ms-50  my-5 bg-gradient-to-r  from-pink-400 via-purple-600 to-purple-700 text-white hover:bg-gradient-to-br focus:ring-purple-300 dark:focus:ring-purple-800">
     Send
      </Button>
</form>
  </div>
  <div className="basis-180 p-10">
    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.543906155709!2d76.32129017452795!3d9.971852190132093!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b08732c64b719d3%3A0x2df7c8c1758dad69!2sVyttila%20Hub%2C%20Vyttila%2C%20Ernakulam%2C%20Kochi%2C%20Kerala%20682019!5e0!3m2!1sen!2sin!4v1751386833427!5m2!1sen!2sin" width="600" height="440"  allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  </div>
  <div className="div"></div>
</div>
<Pagefooter/>
    </div>
  )
}

export default Contact
