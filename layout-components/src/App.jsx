import { SplitScreen } from './SplitScreen'
import { LargePersonListItem } from './LargePersonListItem'
import { RegularList } from './RegularList'
import { SmallPersonListItem } from './SmallPersonListItem'
import { Modal } from './Modal'

const LeftSideComponent = ({ message }) => {
  return <h1 style= {{ backgroundColor: 'green'}}>{message}</h1>
}


const RightSideComponent = ({ message }) => {
  return <h1 style= {{ backgroundColor: 'red'}}>{message}</h1>
}


const people = [{
	name: 'John Doe',
	age: 54,
	hairColor: 'brown',
	hobbies: ['swimming', 'bicycling', 'video games'],
}, {
	name: 'Brenda Smith',
	age: 33,
	hairColor: 'black',
	hobbies: ['golf', 'mathematics'],
}, {
	name: 'Jane Garcia',
	age: 27,
	hairColor: 'blonde',
	hobbies: ['biology', 'medicine', 'gymnastics'],
}];

const products = [{
	name: 'Flat-Screen TV',
	price: '$300',
	description: 'Huge LCD screen, a great deal',
	rating: 4.5,
}, {
	name: 'Basketball',
	price: '$10',
	description: 'Just like the pros use',
	rating: 3.8,
}, {
	name: 'Running Shoes',
	price: '$120',
	description: 'State-of-the-art technology for optimum running',
	rating: 4.2,
}];

// function App() {

//   return (
//     <>
//       <SplitScreen leftWeight={1} rightWeight={5} >
//         <LeftSideComponent message="Left!" />
//         <RightSideComponent message="Right!" />
//       </SplitScreen>
//     </>
//   )
// }


// function App() {

//   return (
//     <>
//       <RegularList 
//         items={people}
//         resourceName="person"
//         itemComponent={LargePersonListItem}
//       />

//       <RegularList 
//         items={people}
//         resourceName="person"
//         itemComponent={SmallPersonListItem}
//       />
//     </>
//   )

// }

function App() {

  return (
    <>
      <Modal>
        {/* <LargePersonListItem person={people[1]} /> */}
        <SplitScreen>
          <h1>The left side</h1>
          <RegularList 
            items={people}
            resourceName="person"
            itemComponent={SmallPersonListItem}
          />
        </SplitScreen>
      </Modal>
    </>
  )

}

export default App
