(function(){
'use strict';
angular.module('creditCardApp').service('TransactionHistoryService',['$http','$q',function($http,$q){
var self=this;
self.getMonthlySpend=function(userId){
var deferred=$q.defer();
var mockSpend=1590;
setTimeout(function(){deferred.resolve(mockSpend);},200);
return deferred.promise;
};
}]);
})();