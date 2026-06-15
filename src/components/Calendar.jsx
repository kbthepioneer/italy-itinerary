import Event from './Event';

const Calendar = () => {
  return (
    <div className="Calendar">
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Sunday</th>
            <th>Monday</th>
            <th>Tuesday</th>
            <th>Wednesday</th>
            <th>Thursday</th>
            <th>Friday</th>
            <th>Saturday</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="time">8 am</td>
            <Event event='Arrive in Rome ✈️' color='green' />
            <td></td>
            <Event event='Breakfast at hotel 🥐' color='orange' />
            <td></td>
            <Event event='Train to Florence 🚆' color='blue' />
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td className="time">9 am</td>
            <td></td>
            <Event event='Colosseum tour 🏛️' color='blue' />
            <Event event='Vatican Museums 🎨' color='pink' />
            <td></td>
            <td></td>
            <Event event='Cinque Terre hike 🥾' color='green' />
            <td></td>
          </tr>
          <tr>
            <td className="time">10 am</td>
            <Event event='Check into hotel 🏨' color='orange' />
            <td></td>
            <td></td>
            <Event event='Arrive Florence 🌸' color='green' />
            <Event event='Uffizi Gallery 🖼️' color='pink' />
            <td></td>
            <Event event='Fly home 🛫' color='blue' />
          </tr>
          <tr>
            <td className="time">11 am</td>
            <td></td>
            <td></td>
            <Event event='Sistine Chapel ✨' color='pink' />
            <Event event='Duomo climb ⛪' color='blue' />
            <td></td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td className="time">12 pm</td>
            <Event event='Lunch near Pantheon 🍝' color='orange' />
            <Event event='Lunch in Trastevere 🍕' color='orange' />
            <td></td>
            <Event event='Lunch in Florence 🥩' color='orange' />
            <td></td>
            <Event event='Lunch in Vernazza 🦞' color='orange' />
            <td></td>
          </tr>
          <tr>
            <td className="time">1 pm</td>
            <td></td>
            <td></td>
            <Event event='St Peters Basilica ⛪' color='pink' />
            <td></td>
            <Event event='Ponte Vecchio 💍' color='green' />
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td className="time">2 pm</td>
            <Event event='Trevi Fountain 🪙' color='blue' />
            <Event event='Roman Forum 🏛️' color='blue' />
            <td></td>
            <Event event='Accademia Gallery 🗿' color='pink' />
            <td></td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td className="time">3 pm</td>
            <td></td>
            <td></td>
            <Event event='Castel Sant Angelo 🏰' color='blue' />
            <td></td>
            <Event event='Boboli Gardens 🌿' color='green' />
            <Event event='Amalfi coast drive 🌊' color='blue' />
            <td></td>
          </tr>
          <tr>
            <td className="time">4 pm</td>
            <Event event='Spanish Steps 🌺' color='pink' />
            <td></td>
            <td></td>
            <Event event='Piazzale Michelangelo 🌅' color='orange' />
            <td></td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td className="time">5 pm</td>
            <Event event='Dinner in Rome 🍷' color='pink' />
            <Event event='Dinner near Colosseum 🍝' color='pink' />
            <Event event='Dinner in Rome 🍷' color='pink' />
            <Event event='Dinner in Florence 🥂' color='pink' />
            <Event event='Dinner in Florence 🍷' color='pink' />
            <Event event='Dinner in Positano 🌊' color='pink' />
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Calendar;