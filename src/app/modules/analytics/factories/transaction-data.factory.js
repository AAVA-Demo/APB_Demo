(function(){
'use strict';
angular.module('creditCardApp.analytics').factory('TransactionDataFactory',['$http','$q',function($http,$q){
const API_BASE='/api';
return{
fetchTransactions:function(dateRange){
const deferred=$q.defer();
const start=dateRange?dateRange.startDate:null;
const end=dateRange?dateRange.endDate:null;
$http.get(API_BASE+'/transactions',{params:{start:start,end:end}}).then(function(response){
const mockTransactions=[
{transactionId:'T001',cardId:'C001',amount:85.50,category:'Food & Dining',merchant:'Restaurant A',transactionDate:new Date('2024-01-15'),description:'Dinner'},
{transactionId:'T002',cardId:'C001',amount:45.00,category:'Fuel',merchant:'Gas Station B',transactionDate:new Date('2024-01-18'),description:'Fuel'},
{transactionId:'T003',cardId:'C002',amount:250.00,category:'Shopping',merchant:'Store C',transactionDate:new Date('2024-01-20'),description:'Clothing'},
{transactionId:'T004',cardId:'C001',amount:120.00,category:'Entertainment',merchant:'Cinema D',transactionDate:new Date('2024-02-05'),description:'Movie tickets'},
{transactionId:'T005',cardId:'C003',amount:500.00,category:'Travel',merchant:'Airline E',transactionDate:new Date('2024-02-10'),description:'Flight booking'},
{transactionId:'T006',cardId:'C002',amount:75.00,category:'Utilities',merchant:'Electric Company',transactionDate:new Date('2024-02-15'),description:'Electricity bill'},
{transactionId:'T007',cardId:'C001',amount:200.00,category:'Healthcare',merchant:'Hospital F',transactionDate:new Date('2024-03-01'),description:'Checkup'},
{transactionId:'T008',cardId:'C003',amount:150.00,category:'Education',merchant:'Bookstore G',transactionDate:new Date('2024-03-05'),description:'Books'},
{transactionId:'T009',cardId:'C002',amount:60.00,category:'Food & Dining',merchant:'Cafe H',transactionDate:new Date('2024-03-10'),description:'Breakfast'},
{transactionId:'T010',cardId:'C001',amount:35.00,category:'Miscellaneous',merchant:'Store I',transactionDate:new Date('2024-03-12'),description:'Misc items'}
];
deferred.resolve(mockTransactions);
},function(error){
const mockTransactions=[
{transactionId:'T001',cardId:'C001',amount:85.50,category:'Food & Dining',merchant:'Restaurant A',transactionDate:new Date('2024-01-15'),description:'Dinner'},
{transactionId:'T002',cardId:'C001',amount:45.00,category:'Fuel',merchant:'Gas Station B',transactionDate:new Date('2024-01-18'),description:'Fuel'},
{transactionId:'T003',cardId:'C002',amount:250.00,category:'Shopping',merchant:'Store C',transactionDate:new Date('2024-01-20'),description:'Clothing'},
{transactionId:'T004',cardId:'C001',amount:120.00,category:'Entertainment',merchant:'Cinema D',transactionDate:new Date('2024-02-05'),description:'Movie tickets'},
{transactionId:'T005',cardId:'C003',amount:500.00,category:'Travel',merchant:'Airline E',transactionDate:new Date('2024-02-10'),description:'Flight booking'},
{transactionId:'T006',cardId:'C002',amount:75.00,category:'Utilities',merchant:'Electric Company',transactionDate:new Date('2024-02-15'),description:'Electricity bill'},
{transactionId:'T007',cardId:'C001',amount:200.00,category:'Healthcare',merchant:'Hospital F',transactionDate:new Date('2024-03-01'),description:'Checkup'},
{transactionId:'T008',cardId:'C003',amount:150.00,category:'Education',merchant:'Bookstore G',transactionDate:new Date('2024-03-05'),description:'Books'},
{transactionId:'T009',cardId:'C002',amount:60.00,category:'Food & Dining',merchant:'Cafe H',transactionDate:new Date('2024-03-10'),description:'Breakfast'},
{transactionId:'T010',cardId:'C001',amount:35.00,category:'Miscellaneous',merchant:'Store I',transactionDate:new Date('2024-03-12'),description:'Misc items'}
];
deferred.resolve(mockTransactions);
});
return deferred.promise;
}
};
}]);
})();