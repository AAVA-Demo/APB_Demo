(function(){
'use strict';
angular.module('cardManagement.module').service('TransactionHistoryService',['$http','$q',function($http,$q){
var service={getTransactions:getTransactions};
return service;
function getTransactions(cardId){
var deferred=$q.defer();
$http.get('/api/transactions?cardId='+cardId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
}]);
})();