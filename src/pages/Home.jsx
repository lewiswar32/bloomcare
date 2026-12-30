import Card from "../components/Card";


export default function Home() {

  return (

    <div className="page">


      <div className="header">

        <div>

          <p className="small">
            Good evening ❤️
          </p>

          <h1>
            BloomCare 🌸
          </h1>

        </div>


        <div className="profile">
          ✨
        </div>

      </div>



      <div className="heroCard">

        <p className="small">
          Your wellness today
        </p>


        <h2>
          Feeling balanced ✨
        </h2>


        <div className="circleProgress">

          75%

        </div>


        <p>
          You're doing amazing. Keep looking after yourself 💗
        </p>


      </div>




      <div className="statsGrid">


        <div className="miniCard">

          <span>
            🌸
          </span>

          <h3>
            Cycle
          </h3>

          <p>
            Day 14
          </p>

        </div>



        <div className="miniCard">

          <span>
            😊
          </span>

          <h3>
            Mood
          </h3>

          <p>
            Happy
          </p>

        </div>


      </div>




      <Card title="📝 Daily Notes">

        <p>
          Keep your thoughts, memories and important moments safe.
        </p>

      </Card>



      <Card title="💗 Today's Reminder">

        <p>
          Drink water, relax and take time for yourself ✨
        </p>

      </Card>



    </div>

  );

}
