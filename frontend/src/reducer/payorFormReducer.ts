export const initialForm = {
  payor_id: "",
  policy_no: "",
  payor_name: "",

  start_date: "",
  end_date: "",

  contacts: [],
};

export function payorFormReducer(state: any, action: any) {
  switch (action.type) {
    case "SET_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "RESET_FORM":
      return initialForm;

    case "SET_FORM":
      return action.payload;

    case "ADD_CONTACT":
      return {
        ...state,

        contacts: [
          ...state.contacts,

          {
            address_type: "",
            address: "",

            telfax_type: "",
            telfax_value: "",
          },
        ],
      };

    case "UPDATE_CONTACT":
      return {
        ...state,

        contacts: state.contacts.map((contact: any, i: number) =>
          i === action.payload.index
            ? {
                ...contact,

                [action.payload.field]: action.payload.value,
              }
            : contact
        ),
      };

    case "DELETE_CONTACT":
      return {
        ...state,

        contacts: state.contacts.filter(
          (_: any, i: number) => i !== action.payload
        ),
      };

    default:
      return state;
  }
}
