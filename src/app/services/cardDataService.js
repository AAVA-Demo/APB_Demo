(function(){
'use strict';
angular.module('creditCardApp').service('cardDataService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
const self=this;
self.fetchAllCards=function(userId){
const deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/cards',{params:{userId:userId||'user123'},timeout:API_CONFIG.timeout}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.fetchCardById=function(cardId){
const deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/cards/'+cardId,{timeout:API_CONFIG.timeout}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();