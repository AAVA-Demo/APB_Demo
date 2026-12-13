(function(){
'use strict';
angular.module('analyticsModule').directive('trendChart',[function(){
return{restrict:'E',scope:{data:'='},template:'<div><canvas id="trendChart" width="400" height="200"></canvas></div>',link:function(scope,element,attrs){
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
const ctx=document.getElementById('trendChart').getContext('2d');
const labels=newData.map(function(d){return d.year+'-'+d.month;});
const values=newData.map(function(d){return d.totalSpend;});
new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#36A2EB',fill:false}]},options:{responsive:true}});
}
});
}};
}]);
})();