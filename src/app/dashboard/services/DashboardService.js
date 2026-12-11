(function(){
'use strict';
angular.module('dashboard').service('DashboardService',['$http','$q','AuthService',function($http,$q,AuthService){
const self=this;
self.getKPIData=function(userId){
const deferred=$q.defer();
const token=AuthService.getAuthToken();
const mockData={userId:userId,totalMonthlySpend:12450.75,totalCreditLimit:150000,totalAvailableCredit:98250.50,totalOutstanding:51749.50,cardCount:5,lastUpdated:new Date(),cards:[{cardId:'card-001',cardNumber:'**** **** **** 1234',cardType:'Visa',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:4500,status:'Active'},{cardId:'card-002',cardNumber:'**** **** **** 5678',cardType:'MasterCard',creditLimit:30000,availableCredit:22000,outstandingAmount:8000,monthlySpend:2800,status:'Active'},{cardId:'card-003',cardNumber:'**** **** **** 9012',cardType:'Amex',creditLimit:40000,availableCredit:28000,outstandingAmount:12000,monthlySpend:3200,status:'Active'},{cardId:'card-004',cardNumber:'**** **** **** 3456',cardType:'Visa',creditLimit:20000,availableCredit:10250.50,outstandingAmount:9749.50,monthlySpend:1450.75,status:'Active'},{cardId:'card-005',cardNumber:'**** **** **** 7890',cardType:'MasterCard',creditLimit:10000,availableCredit:3000,outstandingAmount:7000,monthlySpend:500,status:'Active'}]};
deferred.resolve(mockData);
return deferred.promise;
};
}]);
})();