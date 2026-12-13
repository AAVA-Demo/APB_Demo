(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
const self=this;
this.getCardsByIds=function(cardIds){
const token=AuthService.getToken();
return $http({method:'POST',url:`${API_CONFIG.baseUrl}/cards/batch`,headers:{'Authorization':`Bearer ${token}`,'Content-Type':'application/json'},data:{cardIds:cardIds},timeout:API_CONFIG.timeout}).then(response=>{
if(response.data&&Array.isArray(response.data)){
return response.data;
}
return [];
}).catch(error=>{
console.error('Error fetching cards:',error);
return $q.reject(error);
});
};
this.getCardsSummary=function(userId){
const token=AuthService.getToken();
return $http({method:'GET',url:`${API_CONFIG.baseUrl}/users/${userId}/cards/summary`,headers:{'Authorization':`Bearer ${token}`},timeout:API_CONFIG.timeout}).then(response=>{
if(response.data&&Array.isArray(response.data)){
return response.data;
}
return [];
}).catch(error=>{
console.error('Error fetching cards summary:',error);
return $q.reject(error);
});
};
this.getCardDetails=function(cardId){
const token=AuthService.getToken();
return $http({method:'GET',url:`${API_CONFIG.baseUrl}/cards/${cardId}`,headers:{'Authorization':`Bearer ${token}`},timeout:API_CONFIG.timeout}).then(response=>{
if(response.data){
return response.data;
}
return $q.reject('No card data');
}).catch(error=>{
console.error('Error fetching card details:',error);
return $q.reject(error);
});
};
}]);
})();