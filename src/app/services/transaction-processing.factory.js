(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionProcessingFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var factory={};
factory.getMonthlySpend=function(userId){
var deferred=$q.defer();
var mockSpend=45320.75;
deferred.resolve(mockSpend);
return deferred.promise;
};
return factory;
}]);
})();