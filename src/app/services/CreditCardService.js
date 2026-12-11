(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',CreditCardService);
CreditCardService.$inject=['$http','$q','API_ENDPOINTS','AuthService'];
function CreditCardService($http,$q,API_ENDPOINTS,AuthService){
const self=this;
let cardMetadataCache=null;
self.getCardMetadata=function(cardIds){
if(cardMetadataCache){
return $q.resolve(filterMetadata(cardIds));
}
return AuthService.getToken().then(function(token){
return $http.get(API_ENDPOINTS.creditCards,{headers:{Authorization:'Bearer '+token}});
}).then(function(response){
cardMetadataCache=response.data||[];
return filterMetadata(cardIds);
},function(error){
return $q.reject(error);
});
};
function filterMetadata(cardIds){
if(!cardIds||cardIds.length===0){
return cardMetadataCache;
}
return cardMetadataCache.filter(function(card){
return cardIds.indexOf(card.cardId)!==-1;
});
}
}
})();