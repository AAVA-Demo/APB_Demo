(function(){
'use strict';
angular.module('creditCardApp').factory('transactionCategorizationFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
return{
getTransactions:function(userId,period){
const deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.transactionsCategorized,{params:{userId:userId,period:period}})
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();