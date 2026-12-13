(function(){
'use strict';
angular.module('creditCardApp').service('TransactionProcessingService',['$http','$q',function($http,$q){
var self=this;
self.getMonthlySpend=function(userId){
var currentMonth=new Date().toISOString().substring(0,7);
var mockSpend={currentMonth:currentMonth,totalSpend:2450.75,transactionCount:38};
return $q.resolve(mockSpend);
};
}]);
TransactionProcessingService.$inject=['$http','$q'];
})();