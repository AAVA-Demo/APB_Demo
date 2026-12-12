(function(){
'use strict';
angular.module('creditCardApp').factory('transactionDataFactory',['$http','$q','$log',function($http,$q,$log){
const API_BASE='/api';
return{
fetchTransactions:function(){
const mockTransactions=[
{transactionId:'T001',cardId:'CC001',cardNumber:'**** 1234',amount:2500,merchant:'Swiggy',category:'Food & Dining',transactionDate:new Date('2024-01-15'),description:'Food delivery'},
{transactionId:'T002',cardId:'CC001',cardNumber:'**** 1234',amount:3200,merchant:'HP Petrol',category:'Fuel',transactionDate:new Date('2024-01-18'),description:'Fuel'},
{transactionId:'T003',cardId:'CC002',cardNumber:'**** 5678',amount:8500,merchant:'Amazon',category:'Shopping',transactionDate:new Date('2024-01-20'),description:'Electronics'},
{transactionId:'T004',cardId:'CC002',cardNumber:'**** 5678',amount:15000,merchant:'MakeMyTrip',category:'Travel',transactionDate:new Date('2024-01-22'),description:'Flight booking'},
{transactionId:'T005',cardId:'CC003',cardNumber:'**** 9012',amount:1200,merchant:'PVR Cinemas',category:'Entertainment',transactionDate:new Date('2024-01-25'),description:'Movie tickets'},
{transactionId:'T006',cardId:'CC001',cardNumber:'**** 1234',amount:4500,merchant:'Reliance Digital',category:'Shopping',transactionDate:new Date('2024-02-01'),description:'Home appliances'},
{transactionId:'T007',cardId:'CC003',cardNumber:'**** 9012',amount:2800,merchant:'Dominos',category:'Food & Dining',transactionDate:new Date('2024-02-05'),description:'Pizza'},
{transactionId:'T008',cardId:'CC002',cardNumber:'**** 5678',amount:1500,merchant:'Shell Petrol',category:'Fuel',transactionDate:new Date('2024-02-08'),description:'Fuel'},
{transactionId:'T009',cardId:'CC001',cardNumber:'**** 1234',amount:950,merchant:'Electricity Board',category:'Utilities',transactionDate:new Date('2024-02-10'),description:'Electricity bill'},
{transactionId:'T010',cardId:'CC003',cardNumber:'**** 9012',amount:3500,merchant:'Apollo Pharmacy',category:'Healthcare',transactionDate:new Date('2024-02-12'),description:'Medicines'},
{transactionId:'T011',cardId:'CC002',cardNumber:'**** 5678',amount:12000,merchant:'Coursera',category:'Education',transactionDate:new Date('2024-02-15'),description:'Online course'},
{transactionId:'T012',cardId:'CC001',cardNumber:'**** 1234',amount:850,merchant:'Misc Store',category:'Miscellaneous',transactionDate:new Date('2024-02-18'),description:'General purchase'}
];
return $q.resolve(mockTransactions);
}
};
}]);
})();