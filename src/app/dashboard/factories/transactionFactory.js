(function(){
'use strict';
angular.module('dashboardModule').factory('TransactionFactory',['$q','$timeout',function($q,$timeout){
const factory={};
const mockTransactions=[
{transactionId:'t1',cardId:'c1',amount:1200,date:new Date('2026-12-05')},
{transactionId:'t2',cardId:'c1',amount:850,date:new Date('2026-12-08')},
{transactionId:'t3',cardId:'c2',amount:2300,date:new Date('2026-12-10')},
{transactionId:'t4',cardId:'c3',amount:4500,date:new Date('2026-12-12')},
{transactionId:'t5',cardId:'c2',amount:670,date:new Date('2026-12-15')}
];
factory.getMonthlyTransactions=function(){
const deferred=$q.defer();
$timeout(function(){
deferred.resolve(angular.copy(mockTransactions));
},300);
return deferred.promise;
};
return factory;
}]);
})();