(function(){
'use strict';
angular.module('creditCardApp').service('creditCardService',['$http','$q','API_BASE_URL','authService',function($http,$q,API_BASE_URL,authService){
const self=this;
self.getAllCards=function(){
const token=authService.getToken();
return $http.get(`${API_BASE_URL}/cards`,{headers:{Authorization:`Bearer ${token}`}}).then(res=>{
const cards=res.data;
const promises=cards.map(card=>$http.get(`${API_BASE_URL}/cards/${card.cardId}/details`,{headers:{Authorization:`Bearer ${token}`}}).then(detailRes=>Object.assign(card,detailRes.data)));
return $q.all(promises);
}).catch(err=>{console.error('Failed to fetch all cards',err);return $q.reject(err);});
};
}]);
})();