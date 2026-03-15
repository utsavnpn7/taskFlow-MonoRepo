export type ApiResponse<T> =
  | {
      data: T;
      message: string;
      success: true;
    }
  | {
      error: string;
      success: false;
    };

let name: string = "utsav";

let response: ApiResponse<{ name: string; ammount: number }>;

response = {
  data: { name: "utsav", ammount: 50 },
  message: "Success",
  success: true,
};
