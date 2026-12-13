(function(){
'use strict';
angular.module('creditCardApp').factory('apiService',['$http','$q',function($http,$q){
const baseUrl='/api';
const mockMode=true;
const mockData={
creditCards:[{cardId:'CC001',cardName:'Visa Platinum',cardNumber:'****1234',creditLimit:50000,currentBalance:15000,availableCredit:35000,monthlySpend:8500,outstandingAmount:15000,dueDate:'2024-01-15'},{cardId:'CC002',cardName:'MasterCard Gold',cardNumber:'****5678',creditLimit:30000,currentBalance:8000,availableCredit:22000,monthlySpend:4200,outstandingAmount:8000,dueDate:'2024-01-20'},{cardId:'CC003',cardName:'Amex Blue',cardNumber:'****9012',creditLimit:40000,currentBalance:12000,availableCredit:28000,monthlySpend:6300,outstandingAmount:12000,dueDate:'2024-01-25'}],
transactions:[{id:'T001',cardId:'CC001',cardName:'Visa Platinum',merchantName:'Walmart',category:'Shopping',amount:1200,currency:'USD',transactionDate:'2024-01-05',description:'Grocery shopping',status:'Completed'},{id:'T002',cardId:'CC001',cardName:'Visa Platinum',merchantName:'Shell Gas',category:'Fuel',amount:450,currency:'USD',transactionDate:'2024-01-04',description:'Fuel refill',status:'Completed'},{id:'T003',cardId:'CC002',cardName:'MasterCard Gold',merchantName:'Olive Garden',category:'Food & Dining',amount:850,currency:'USD',transactionDate:'2024-01-03',description:'Dinner',status:'Completed'},{id:'T004',cardId:'CC001',cardName:'Visa Platinum',merchantName:'Amazon',category:'Shopping',amount:2300,currency:'USD',transactionDate:'2024-01-02',description:'Electronics',status:'Completed'},{id:'T005',cardId:'CC003',cardName:'Amex Blue',merchantName:'Delta Airlines',category:'Travel',amount:5500,currency:'USD',transactionDate:'2024-01-01',description:'Flight tickets',status:'Completed'},{id:'T006',cardId:'CC002',cardName:'MasterCard Gold',merchantName:'Netflix',category:'Entertainment',amount:150,currency:'USD',transactionDate:'2023-12-30',description:'Subscription',status:'Completed'},{id:'T007',cardId:'CC001',cardName:'Visa Platinum',merchantName:'Electric Company',category:'Utilities',amount:800,currency:'USD',transactionDate:'2023-12-28',description:'Electricity bill',status:'Completed'},{id:'T008',cardId:'CC003',cardName:'Amex Blue',merchantName:'CVS Pharmacy',category:'Healthcare',amount:300,currency:'USD',transactionDate:'2023-12-25',description:'Medicines',status:'Completed'},{id:'T009',cardId:'CC002',cardName:'MasterCard Gold',merchantName:'Coursera',category:'Education',amount:500,currency:'USD',transactionDate:'2023-12-20',description:'Online course',status:'Completed'},{id:'T010',cardId:'CC001',cardName:'Visa Platinum',merchantName:'Home Depot',category:'Miscellaneous',amount:1500,currency:'USD',transactionDate:'2023-12-15',description:'Home repairs',status:'Completed'},{id:'T011',cardId:'CC002',cardName:'MasterCard Gold',merchantName:'Starbucks',category:'Food & Dining',amount:120,currency:'USD',transactionDate:'2023-12-10',description:'Coffee',status:'Completed'},{id:'T012',cardId:'CC003',cardName:'Amex Blue',merchantName:'BP Gas',category:'Fuel',amount:600,currency:'USD',transactionDate:'2023-12-05',description:'Fuel',status:'Completed'}]
};
function get(endpoint){
if(mockMode){
const defer=$q.defer();
setTimeout(function(){
if(endpoint==='/creditcards')defer.resolve({data:mockData.creditCards});
else if(endpoint==='/transactions')defer.resolve({data:mockData.transactions});
else defer.reject({data:'Endpoint not found'});
},300);
return defer.promise;
}
return $http.get(baseUrl+endpoint);
}
function post(endpoint,data){
if(mockMode){
const defer=$q.defer();
setTimeout(function(){defer.resolve({data:data});},300);
return defer.promise;
}
return $http.post(baseUrl+endpoint,data);
}
return{get:get,post:post};
}]);
})();