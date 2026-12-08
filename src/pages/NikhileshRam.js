
import Head from 'next/head';

export default function NikhileshRamPage() {
  return (
    <div className='container'>
      <Head>
        <title>About Me - Nikhilesh Ram</title>
        <link rel='icon' href='/favicon.ico' />
      </Head>

      <main>
        <div className='underline'>
          <h1 className='title'>Hey, I'm Nikhilesh Ram!</h1>
        </div>

        <img
          className='pic'
          src='/profile.jpg'
          alt='Profile picture'
        />

        <p className='description'>
         
        <p className='description'>
        Hello! My name is Nikhilesh Ram. I am a computer science student
        with interests in technology, gaming, and sports.
        Outside of academics, I enjoy boxing, which has helped
        me develop discipline, focus, and determination. I also
        enjoy gaming and exploring technology, especially
        learning about computers, programming, and how different
        technologies work. I look forward to expanding my
         knowledge of computer science, developing new skills,
        and pursuing opportunities in the technology field.
        </p>

        </p>

        <a className='button' href='/'>
          <p>Back to Home Page</p>
        </a>
      </main>

      <style jsx>{`
        .container {
          min-height: 100vh;
          padding: 0 0.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          max-width: 60rem;
          margin: auto;
        }

        main {
          padding: 5rem 0;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        .title {
          margin: 0;
          line-height: 1.15;
          font-size: 4rem;
          text-align: center;
        }

        .underline {
          margin-bottom: 1.5rem;
        }

        .description {
          line-height: 1.5;
          font-size: 1.3rem;
        }

        .pic {
          height: 300px;
          width: 300px;
          object-fit: cover;
          border-radius: 50%;
        }

        .button {
          padding: 0.5rem 1rem;
          text-align: center;
          color: inherit;
          text-decoration: none;
          border: 1px solid #eaeaea;
          border-radius: 10px;
          transition: color 0.15s ease,
            border-color 0.15s ease;
        }

        .button:hover,
        .button:focus {
          color: #0070f3;
          border-color: #0070f3;
        }

        .button p {
          font-size: 1rem;
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}
