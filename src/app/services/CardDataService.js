(function(){
'use strict';
angular.module('creditCardApp').factory('CardDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
const API_BASE='https://api.creditcard.demo';
const cache=$cacheFactory('cardDataCache');
return{
getAllCards:function(userId){
const cacheKey='cards_'+userId;
const cachedData=cache.get(cacheKey);
if(cachedData){
return $q.resolve(cachedData);
}
const deferred=$q.defer();
$http.get(API_BASE+'/cards?userId='+userId)
.then(function(response){
cache.put(cacheKey,response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
getCardById:function(cardId){
const deferred=$q.defer();
$http.get(API_BASE+'/cards/'+cardId)
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
clearCache:function(){
cache.removeAll();
}
};
}]);
})();