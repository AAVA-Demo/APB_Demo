(function(){
'use strict';
angular.module('creditCardApp').service('creditCardService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
const self=this;
self.getAllCreditCards=function(userId){
const deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.creditCards,{params:{userId:userId}})
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();