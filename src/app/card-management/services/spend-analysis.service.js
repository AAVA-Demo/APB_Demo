(function(){
'use strict';
angular.module('cardManagement').service('SpendAnalysisService',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
var self=this;
self.getCardWiseSpend=function(cardIds){
var deferred=$q.defer();
$http.post(API_ENDPOINTS.CARD_SPEND,{cardIds:cardIds}).then(function(response){
var spendMap={};
angular.forEach(response.data,function(item){
spendMap[item.cardId]=item;
});
deferred.resolve(spendMap);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();