(function(){
'use strict';
angular.module('analyticsModule').service('TransactionCategorizationService',['$http','$q',function($http,$q){
var self=this;
self.getCategorizedData=function(transactions){
var deferred=$q.defer();
deferred.resolve(transactions);
return deferred.promise;
};
}]);
})();