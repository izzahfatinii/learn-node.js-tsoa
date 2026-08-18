import axios from "axios";

export class HealthServices {
  async try_api() {
    const users = await (async () => {
      try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users");
        return response.data;
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    })();

    // console.log("List of users:");
    // console.log(users);
    return { users: users };
  }

  async try_api2() {
    const users = (() => {
      try {
        return axios.get("https://jsonplaceholder.typicode.com/users").then((response) => {
          return response.data;
        });
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    })();

    // console.log("List of users:");
    // console.log(users);
    return { users: users };
  }
}
