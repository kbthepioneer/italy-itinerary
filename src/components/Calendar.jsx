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
            <Event event='Arrive in Rome ✈️' color='green' location='Rome Airport' />
            <td></td>
            <Event event='Breakfast at hotel 🥐' color='orange' location='Hotel Nazionale' />
            <td></td>
            <Event event='Train to Florence 🚆' color='blue' location='Roma Termini' />
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td className="time">9 am</td>
            <td></td>
            <Event event='Colosseum tour 🏛️' color='blue' location='Piazza del Colosseo' />
            <Event event='Vatican Museums 🎨' color='pink' location='Vatican City' />
            <td></td>
            <td></td>
            <Event event='Cinque Terre hike 🥾' color='green' location='Monterosso Trail' />
            <td></td>
          </tr>
          <tr>
            <td className="time">10 am</td>
            <Event event='Check into hotel 🏨' color='orange' location='Hotel Nazionale' />
            <td></td>
            <td></td>
            <Event event='Arrive Florence 🌸' color='green' location='Santa Maria Novella' />
            <Event event='Uffizi Gallery 🖼️' color='pink' location='Piazzale degli Uffizi' />
            <td></td>
            <Event event='Fly home 🛫' color='blue' location='Florence Airport' />
          </tr>
          <tr>
            <td className="time">11 am</td>
            <td></td>
            <td></td>
            <Event event='Sistine Chapel ✨' color='pink' location='Vatican City' />
            <Event event='Duomo climb ⛪' color='blue' location='Piazza del Duomo' />
            <td></td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td className="time">12 pm</td>
            <Event event='Lunch near Pantheon 🍝' color='orange' location='Piazza della Rotonda' />
            <Event event='Lunch in Trastevere 🍕' color='orange' location='Trastevere, Rome' />
            <td></td>
            <Event event='Lunch in Florence 🥩' color='orange' location='Mercato Centrale' />
            <td></td>
            <Event event='Lunch in Vernazza 🦞' color='orange' location='Vernazza, Cinque Terre' />
            <td></td>
          </tr>
          <tr>
            <td className="time">1 pm</td>
            <td></td>
            <td></td>
            <Event event='St Peters Basilica ⛪' color='pink' location='Vatican City' />
            <td></td>
            <Event event='Ponte Vecchio 💍' color='green' location='Ponte Vecchio, Florence' />
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td className="time">2 pm</td>
            <Event event='Trevi Fountain 🪙' color='blue' location='Piazza di Trevi' />
            <Event event='Roman Forum 🏛️' color='blue' location='Via Sacra, Rome' />
            <td></td>
            <Event event='Accademia Gallery 🗿' color='pink' location='Via Ricasoli, Florence' />
            <td></td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td className="time">3 pm</td>
            <td></td>
            <td></td>
            <Event event='Castel Sant Angelo 🏰' color='blue' location='Lungotevere Castello' />
            <td></td>
            <Event event='Boboli Gardens 🌿' color='green' location='Palazzo Pitti, Florence' />
            <Event event='Amalfi coast drive 🌊' color='blue' location='SS163 Amalfitana' />
            <td></td>
          </tr>
          <tr>
            <td className="time">4 pm</td>
            <Event event='Spanish Steps 🌺' color='pink' location='Piazza di Spagna' />
            <td></td>
            <td></td>
            <Event event='Piazzale Michelangelo 🌅' color='orange' location='Florence Overlook' />
            <td></td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td className="time">5 pm</td>
            <Event event='Dinner in Rome 🍷' color='pink' location='Campo de Fiori' />
            <Event event='Dinner near Colosseum 🍝' color='pink' location='Via Sacra, Rome' />
            <Event event='Dinner in Rome 🍷' color='pink' location='Piazza Navona' />
            <Event event='Dinner in Florence 🥂' color='pink' location='Oltrarno, Florence' />
            <Event event='Dinner in Florence 🍷' color='pink' location='Santo Spirito' />
            <Event event='Dinner in Positano 🌊' color='pink' location='Via Positanesi' />
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Calendar;