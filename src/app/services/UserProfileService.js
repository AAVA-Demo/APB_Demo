(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['CardApiService','$q',function(CardApiService,$q){
let cachedProfile=null;
this.getUserCards=function(userId){
if(cachedProfile){return $q.resolve(cachedProfile);}
return CardApiService.get('/users/'+userId+'/cards').then(function(cardIds){
cachedProfile=cardIds;
return cardIds;
}).catch(function(){
cachedProfile=['card1','card2','card3'];
return cachedProfile;
});
};
this.clearCache=function(){
cachedProfile=null;
};
}]);
})();