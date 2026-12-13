(function(){
'use strict';
angular.module('creditCardModule').factory('CardManagementService',['ApiGatewayService','CreditCard','$q',function(ApiGatewayService,CreditCard,$q){
var service={};
service.getAllCards=function(){
return ApiGatewayService.get('/cards').then(function(data){
var cards=(data.cards||[]).map(function(cardData){
return new CreditCard(cardData);
});
return cards;
}).catch(function(error){
console.error('Error fetching cards:',error);
return $q.reject(error);
});
};
service.getCardById=function(cardId){
return ApiGatewayService.get('/cards/'+cardId).then(function(data){
return new CreditCard(data);
}).catch(function(error){
console.error('Error fetching card:',error);
return $q.reject(error);
});
};
service.syncCards=function(){
return ApiGatewayService.post('/cards/sync',{}).then(function(data){
return data;
}).catch(function(error){
console.error('Error syncing cards:',error);
return $q.reject(error);
});
};
return service;
}]);
})();