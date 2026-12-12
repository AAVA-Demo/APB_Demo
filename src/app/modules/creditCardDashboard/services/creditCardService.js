(function(){
'use strict';
angular.module('creditCardDashboard').service('CreditCardService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
const self=this;
let cachedCards=null;
self.getAllCards=function(){
if(cachedCards){return $q.resolve(cachedCards);}
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.creditCards).then(function(response){
cachedCards=response.data;
return cachedCards;
},function(error){
return $q.reject(error);});
};
self.clearCache=function(){cachedCards=null;};
}]);
})();