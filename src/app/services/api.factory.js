(function(){
'use strict';
angular.module('creditCardApp').factory('ApiFactory',['$http','$q',function($http,$q){
var baseUrl='/api';
var mockMode=true;
var mockData={cards:[{cardId:'CC001',cardNumber:'****1234',cardHolderName:'John Doe',bankName:'ABC Bank',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,lastUpdated:new Date()},{cardId:'CC002',cardNumber:'****5678',cardHolderName:'John Doe',bankName:'XYZ Bank',creditLimit:30000,availableCredit:20000,outstandingAmount:10000,lastUpdated:new Date()},{cardId:'CC003',cardNumber:'****9012',cardHolderName:'John Doe',bankName:'DEF Bank',creditLimit:20000,availableCredit:15000,outstandingAmount:5000,lastUpdated:new Date()}],transactions:[{transactionId:'T001',cardId:'CC001',cardName:'ABC Bank ****1234',amount:1500,transactionType:'Debit',merchantName:'Grocery Store',category:'Food & Dining',transactionDate:new Date('2024-01-15'),status:'Completed',description:'Weekly groceries'},{transactionId:'T002',cardId:'CC001',cardName:'ABC Bank ****1234',amount:3000,transactionType:'Debit',merchantName:'Fuel Station',category:'Fuel',transactionDate:new Date('2024-01-18'),status:'Completed',description:'Fuel refill'},{transactionId:'T003',cardId:'CC002',cardName:'XYZ Bank ****5678',amount:5000,transactionType:'Debit',merchantName:'Electronics Store',category:'Shopping',transactionDate:new Date('2024-01-20'),status:'Completed',description:'Laptop accessories'},{transactionId:'T004',cardId:'CC002',cardName:'XYZ Bank ****5678',amount:2000,transactionType:'Debit',merchantName:'Restaurant',category:'Food & Dining',transactionDate:new Date('2024-01-22'),status:'Completed',description:'Dinner'},{transactionId:'T005',cardId:'CC003',cardName:'DEF Bank ****9012',amount:1000,transactionType:'Debit',merchantName:'Movie Theater',category:'Entertainment',transactionDate:new Date('2024-01-25'),status:'Completed',description:'Movie tickets'},{transactionId:'T006',cardId:'CC001',cardName:'ABC Bank ****1234',amount:800,transactionType:'Debit',merchantName:'Pharmacy',category:'Healthcare',transactionDate:new Date('2024-02-01'),status:'Completed',description:'Medicines'},{transactionId:'T007',cardId:'CC003',cardName:'DEF Bank ****9012',amount:1200,transactionType:'Debit',merchantName:'Utility Company',category:'Utilities',transactionDate:new Date('2024-02-05'),status:'Completed',description:'Electricity bill'},{transactionId:'T008',cardId:'CC002',cardName:'XYZ Bank ****5678',amount:4000,transactionType:'Debit',merchantName:'Airline',category:'Travel',transactionDate:new Date('2024-02-10'),status:'Completed',description:'Flight booking'},{transactionId:'T009',cardId:'CC001',cardName:'ABC Bank ****1234',amount:1500,transactionType:'Debit',merchantName:'Bookstore',category:'Education',transactionDate:new Date('2024-02-12'),status:'Completed',description:'Course books'},{transactionId:'T010',cardId:'CC003',cardName:'DEF Bank ****9012',amount:500,transactionType:'Debit',merchantName:'Coffee Shop',category:'Food & Dining',transactionDate:new Date('2024-02-15'),status:'Completed',description:'Coffee and snacks'},{transactionId:'T011',cardId:'CC002',cardName:'XYZ Bank ****5678',amount:2500,transactionType:'Debit',merchantName:'Clothing Store',category:'Shopping',transactionDate:new Date('2024-02-18'),status:'Completed',description:'Winter clothes'},{transactionId:'T012',cardId:'CC001',cardName:'ABC Bank ****1234',amount:3500,transactionType:'Debit',merchantName:'Hotel',category:'Travel',transactionDate:new Date('2024-02-20'),status:'Completed',description:'Hotel stay'},{transactionId:'T013',cardId:'CC003',cardName:'DEF Bank ****9012',amount:600,transactionType:'Debit',merchantName:'Gym',category:'Miscellaneous',transactionDate:new Date('2024-02-22'),status:'Completed',description:'Gym membership'},{transactionId:'T014',cardId:'CC002',cardName:'XYZ Bank ****5678',amount:1800,transactionType:'Debit',merchantName:'Supermarket',category:'Food & Dining',transactionDate:new Date('2024-02-25'),status:'Completed',description:'Monthly groceries'},{transactionId:'T015',cardId:'CC001',cardName:'ABC Bank ****1234',amount:2200,transactionType:'Debit',merchantName:'Fuel Station',category:'Fuel',transactionDate:new Date('2024-02-28'),status:'Completed',description:'Fuel refill'}],monthlySpend:32100};
function get(endpoint,params){
if(mockMode){
var deferred=$q.defer();
setTimeout(function(){
if(endpoint==='/cards'){
deferred.resolve({data:mockData.cards});
}else if(endpoint==='/transactions/monthly'){
deferred.resolve({data:{monthlySpend:mockData.monthlySpend}});
}else if(endpoint==='/transactions'){
var filtered=mockData.transactions;
if(params&&params.cardId){
filtered=filtered.filter(function(t){return t.cardId===params.cardId;});
}
if(params&&params.startDate){
var start=new Date(params.startDate);
filtered=filtered.filter(function(t){return new Date(t.transactionDate)>=start;});
}
if(params&&params.endDate){
var end=new Date(params.endDate);
filtered=filtered.filter(function(t){return new Date(t.transactionDate)<=end;});
}
var page=params&&params.page?parseInt(params.page):1;
var size=params&&params.size?parseInt(params.size):50;
var start=(page-1)*size;
var paginated=filtered.slice(start,start+size);
deferred.resolve({data:{transactions:paginated,pagination:{currentPage:page,totalPages:Math.ceil(filtered.length/size),totalRecords:filtered.length,pageSize:size}}});
}else{
deferred.reject({status:404,data:{message:'Endpoint not found'}});
}
},300);
return deferred.promise;
}
return $http.get(baseUrl+endpoint,{params:params});
}
return{get:get};
}]);
})();