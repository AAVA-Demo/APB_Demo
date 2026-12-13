(function(){
'use strict';
angular.module('creditCardApp').service('SpendAnalysisService',['$http','$q','AuthService',function($http,$q,AuthService){
const API_BASE='/api/cards';
this.getCardSpending=function(cardId){
const config=AuthService.setAuthHeader({});
return $http.get(API_BASE+'/'+cardId+'/spending',config).then(function(response){
return response.data;
}).catch(function(error){
const mockSpending={
cardId:cardId,
monthlySpend:4200,
utilizationRate:26,
spendingPatterns:[
{category:'Food & Dining',amount:1200,percentage:28.6},
{category:'Fuel',amount:800,percentage:19},
{category:'Shopping',amount:1100,percentage:26.2},
{category:'Travel',amount:600,percentage:14.3},
{category:'Entertainment',amount:300,percentage:7.1},
{category:'Utilities',amount:200,percentage:4.8}
],
comparisonMetrics:{avgMonthlySpend:3800,spendVelocity:1.11}
};
return $q.resolve(mockSpending);
});
};
this.getCardComparison=function(){
const userId=AuthService.getUserId();
const config=AuthService.setAuthHeader({});
return $http.get(API_BASE+'/comparison?userId='+userId,config).then(function(response){
return response.data;
}).catch(function(error){
const mockComparison={cards:[{cardId:'card_001',cardType:'Visa',utilizationRate:26,monthlySpend:4200,availableCredit:14800},{cardId:'card_002',cardType:'MasterCard',utilizationRate:25.3,monthlySpend:3150,availableCredit:11200},{cardId:'card_003',cardType:'Amex',utilizationRate:30,monthlySpend:5100,availableCredit:10500}]};
return $q.resolve(mockComparison);
});
};
}]);
})();