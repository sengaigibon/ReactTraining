import axios from 'axios';
import './App.css';
import { DataLoader } from './DataLoader';
import { ResourceLoader } from './ResourceLoader';
import { UserInfo } from './UserInfo';

// function App() {

//   return (
//     <div>
//       {['101', '102', '103'].map(userId => (
//         <ResourceLoader 
//           resourceUrl={'/api/users/' + userId}
//           resourceName='user'
//         >
//           <UserInfo />
//         </ResourceLoader>
//       ))}
//     </div>
//   )
// }

const getServerData = resourceUrl => async () => {
  const response = await axios.get(resourceUrl);
  return response.data; 
}

const getDummyData = () => {
  return {
    id: '104',
    name: 'Janja Garnbret',
    age: 27,
    hairColor: 'blonde',
    hobbies: ['sport climbing', 'bouldering', 'modelling'],
  }; 
}

function App() {

  return (
    <div>

      <DataLoader
        getDataFn={getServerData("/api/users/102")}
        resourceName="user"
      >
        <UserInfo />
      </DataLoader>

      <DataLoader
        getDataFn={getDummyData()}
        resourceName="user"
      >
        <UserInfo />
      </DataLoader>
    
    </div>
  )
}

export default App
