(function(){
'use strict';
angular.module('creditCardApp').service('TransactionProcessingService',['$http','AuthFactory',function($http,AuthFactory){
var service=this;
service.calculateMonthlySpend=function(transactions){
var currentMonth=new Date().getMonth();
var currentYear=new Date().getFullYear();
return transactions.filter(function(t){
var tDate=new Date(t.transactionDate);
return tDate.getMonth()===currentMonth&&tDate.getFullYear()===currentYear;
}).reduce(function(sum,t){return sum+t.amount;},0);
};
service.calculateOutstanding=function(transactions){
return transactions.filter(function(t){return t.status==='Posted';}).reduce(function(sum,t){return sum+t.amount;},0);
};
}]);
})();