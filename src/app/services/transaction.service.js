(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionService',['$http','$q',function($http,$q){
var baseUrl='/api';
function getCardSpendAnalysis(cardId){
var deferred=$q.defer();
$http.get(baseUrl+'/transactions/card/'+cardId+'/analysis').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
return{getCardSpendAnalysis:getCardSpendAnalysis};
}]);
})();