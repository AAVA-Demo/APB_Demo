(function(){
'use strict';
angular.module('creditCardApp').service('TransactionProcessingService',['$http','$q',function($http,$q){
var self=this;
self.getMonthlySpend=function(userId){
var deferred=$q.defer();
var currentMonth=new Date().getMonth();
var mockSpend=1590;
setTimeout(function(){deferred.resolve({monthlySpend:mockSpend});},200);
return deferred.promise;
};
}]);
})();