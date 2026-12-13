(function(){
'use strict';
angular.module('creditCardApp').factory('CardService',['$http','$q','AuthService',function($http,$q,AuthService){
const API_BASE='/api/cards';
const service={
getAllCards:function(){
const deferred=$q.defer();
$http.get(API_BASE,{headers:AuthService.getAuthHeaders()}).then(function(response){
deferred.resolve(response.data||[]);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
getCardDetails:function(cardId){
const deferred=$q.defer();
$http.get(API_BASE+'/'+cardId,{headers:AuthService.getAuthHeaders()}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
getCardSpendSummary:function(cardId){
const deferred=$q.defer();
$http.get(API_BASE+'/'+cardId+'/spend',{headers:AuthService.getAuthHeaders()}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
registerCard:function(cardData){
return $http.post(API_BASE,cardData,{headers:AuthService.getAuthHeaders()});
},
deleteCard:function(cardId){
return $http.delete(API_BASE+'/'+cardId,{headers:AuthService.getAuthHeaders()});
}
};
return service;
}]);
})();