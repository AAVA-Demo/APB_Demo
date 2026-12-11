(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',CreditCardDataFactory);
CreditCardDataFactory.$inject=['$http','$q','API_ENDPOINTS','AuthService'];
function CreditCardDataFactory($http,$q,API_ENDPOINTS,AuthService){
let cachedCards=null;
let cacheTimestamp=null;
const CACHE_DURATION=60000;
return{fetchAllCards:fetchAllCards,clearCache:clearCache};
function fetchAllCards(){
const now=Date.now();
if(cachedCards&&cacheTimestamp&&(now-cacheTimestamp<CACHE_DURATION)){
return $q.resolve(cachedCards);
}
return AuthService.getToken().then(function(token){
return $http.get(API_ENDPOINTS.creditCards,{headers:{Authorization:'Bearer '+token}});
}).then(function(response){
cachedCards=response.data||[];
cacheTimestamp=Date.now();
return cachedCards;
},function(error){
return $q.reject(error);
});
}
function clearCache(){
cachedCards=null;
cacheTimestamp=null;
}
}
})();