(function(){
'use strict';
angular.module('cardManagement').factory('spendAnalysisService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
const service={};
service.getCardSpendAnalysis=function(cardId){
const deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/cards/'+cardId+'/spending',{timeout:API_CONFIG.timeout}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return service;
}]);
})();