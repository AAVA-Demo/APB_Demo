(function(){
'use strict';
angular.module('creditCardModule').service('TransactionService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var self=this;
self.getCardSpendSummary=function(cardId){
var deferred=$q.defer();
$http.get(API_CONFIG.BASE_URL+API_CONFIG.ENDPOINTS.TRANSACTIONS+'/summary?cardId='+cardId,{timeout:API_CONFIG.TIMEOUT}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();