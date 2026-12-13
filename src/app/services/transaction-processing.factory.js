(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionProcessingFactory',['$http','$q',function($http,$q){
return{getCardTransactions:function(cardId){
const deferred=$q.defer();
$http.get('/api/transactions?cardId='+cardId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}};
}]);
})();