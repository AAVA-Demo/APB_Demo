(function(){
'use strict';
angular.module('transactionAnalytics').factory('TransactionDataFactory',['$q','$timeout',function($q,$timeout){
const factory={};
let cachedTransactions=null;
const mockTransactions=[
{transactionId:'t1',cardId:'c1',amount:1200,date:new Date('2026-12-05'),merchant:'Pizza Hut',category:'Food & Dining',description:'Dinner'},
{transactionId:'t2',cardId:'c1',amount:850,date:new Date('2026-12-08'),merchant:'Shell Fuel',category:'Fuel',description:'Fuel refill'},
{transactionId:'t3',cardId:'c2',amount:2300,date:new Date('2026-12-10'),merchant:'Amazon',category:'Shopping',description:'Electronics'},
{transactionId:'t4',cardId:'c3',amount:4500,date:new Date('2026-12-12'),merchant:'MakeMyTrip',category:'Travel',description:'Flight booking'},
{transactionId:'t5',cardId:'c2',amount:670,date:new Date('2026-12-15'),merchant:'Netflix',category:'Entertainment',description:'Subscription'},
{transactionId:'t6',cardId:'c1',amount:1500,date:new Date('2026-11-20'),merchant:'Electricity Board',category:'Utilities',description:'Bill payment'},
{transactionId:'t7',cardId:'c3',amount:3200,date:new Date('2026-11-25'),merchant:'Apollo Pharmacy',category:'Healthcare',description:'Medicines'},
{transactionId:'t8',cardId:'c2',amount:5000,date:new Date('2026-11-28'),merchant:'University',category:'Education',description:'Tuition fee'},
{transactionId:'t9',cardId:'c1',amount:450,date:new Date('2026-10-15'),merchant:'Cafe Coffee Day',category:'Food & Dining',description:'Coffee'},
{transactionId:'t10',cardId:'c3',amount:1200,date:new Date('2026-10-20'),merchant:'PVR Cinemas',category:'Entertainment',description:'Movie tickets'}
];
factory.fetchTransactions=function(){
const deferred=$q.defer();
if(cachedTransactions){
deferred.resolve(angular.copy(cachedTransactions));
return deferred.promise;
}
$timeout(function(){
cachedTransactions=angular.copy(mockTransactions);
deferred.resolve(angular.copy(cachedTransactions));
},400);
return deferred.promise;
};
return factory;
}]);
})();