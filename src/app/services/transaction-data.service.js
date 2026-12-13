(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q',function($http,$q){
var service=this;
var cache=null;
var mockTransactions=[
{transactionId:'T001',cardId:'C001',amount:1250,date:new Date('2024-01-28'),merchant:'Amazon',category:'Shopping'},
{transactionId:'T002',cardId:'C001',amount:3500,date:new Date('2024-01-27'),merchant:'Hilton Hotels',category:'Travel'},
{transactionId:'T003',cardId:'C002',amount:850,date:new Date('2024-01-26'),merchant:'Shell Gas',category:'Fuel'},
{transactionId:'T004',cardId:'C002',amount:2200,date:new Date('2024-01-25'),merchant:'Walmart',category:'Shopping'},
{transactionId:'T005',cardId:'C003',amount:5500,date:new Date('2024-01-24'),merchant:'Delta Airlines',category:'Travel'},
{transactionId:'T006',cardId:'C001',amount:450,date:new Date('2024-01-23'),merchant:'Olive Garden',category:'Food & Dining'},
{transactionId:'T007',cardId:'C003',amount:1200,date:new Date('2024-01-22'),merchant:'Best Buy',category:'Shopping'},
{transactionId:'T008',cardId:'C002',amount:320,date:new Date('2024-01-21'),merchant:'Starbucks',category:'Food & Dining'},
{transactionId:'T009',cardId:'C001',amount:180,date:new Date('2024-01-20'),merchant:'Electric Company',category:'Utilities'},
{transactionId:'T010',cardId:'C003',amount:950,date:new Date('2024-01-19'),merchant:'AMC Theatres',category:'Entertainment'},
{transactionId:'T011',cardId:'C002',amount:2500,date:new Date('2024-01-18'),merchant:'City Hospital',category:'Healthcare'},
{transactionId:'T012',cardId:'C001',amount:1800,date:new Date('2024-01-17'),merchant:'University',category:'Education'},
{transactionId:'T013',cardId:'C003',amount:650,date:new Date('2024-01-16'),merchant:'Various',category:'Miscellaneous'},
{transactionId:'T014',cardId:'C002',amount:420,date:new Date('2024-01-15'),merchant:'BP Gas',category:'Fuel'},
{transactionId:'T015',cardId:'C001',amount:780,date:new Date('2024-01-14'),merchant:'Target',category:'Shopping'},
{transactionId:'T016',cardId:'C002',amount:1150,date:new Date('2023-12-28'),merchant:'Costco',category:'Shopping'},
{transactionId:'T017',cardId:'C003',amount:2800,date:new Date('2023-12-25'),merchant:'United Airlines',category:'Travel'},
{transactionId:'T018',cardId:'C001',amount:650,date:new Date('2023-12-20'),merchant:'Cheesecake Factory',category:'Food & Dining'},
{transactionId:'T019',cardId:'C002',amount:380,date:new Date('2023-12-15'),merchant:'Chevron',category:'Fuel'},
{transactionId:'T020',cardId:'C003',amount:1900,date:new Date('2023-12-10'),merchant:'Apple Store',category:'Shopping'},
{transactionId:'T021',cardId:'C001',amount:220,date:new Date('2023-11-28'),merchant:'Water Bill',category:'Utilities'},
{transactionId:'T022',cardId:'C002',amount:1500,date:new Date('2023-11-25'),merchant:'Pharmacy',category:'Healthcare'},
{transactionId:'T023',cardId:'C003',amount:3200,date:new Date('2023-11-20'),merchant:'Marriott',category:'Travel'},
{transactionId:'T024',cardId:'C001',amount:890,date:new Date('2023-11-15'),merchant:'Netflix',category:'Entertainment'},
{transactionId:'T025',cardId:'C002',amount:1200,date:new Date('2023-11-10'),merchant:'School',category:'Education'}
];
service.fetchTransactions=function(timeRange){
var deferred=$q.defer();
setTimeout(function(){
var filtered=angular.copy(mockTransactions);
if(timeRange){
if(timeRange.startDate){
filtered=filtered.filter(function(t){return new Date(t.date)>=new Date(timeRange.startDate);});
}
if(timeRange.endDate){
filtered=filtered.filter(function(t){return new Date(t.date)<=new Date(timeRange.endDate);});
}
}
cache=filtered;
deferred.resolve(filtered);
},300);
return deferred.promise;
};
service.getCachedTransactions=function(){
return cache||[];
};
}]);
})();