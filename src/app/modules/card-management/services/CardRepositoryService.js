(function(){
'use strict';
angular.module('creditCardApp')
.service('CardRepositoryService',['ApiService','DataMaskingService','$q','$cacheFactory',function(ApiService,DataMaskingService,$q,$cacheFactory){
const cache=$cacheFactory('cardCache');
this.getAllCards=function(){
const cached=cache.get('cards');
if(cached)return $q.resolve(cached);
return ApiService.get('/cards').then(response=>{
const cards=response.data.map(card=>DataMaskingService.maskSensitiveData(card));
cache.put('cards',cards);
return cards;
}).catch(error=>{throw error;});
};
}]);
})();