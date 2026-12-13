(function(){
'use strict';
angular.module('analyticsModule').directive('categoryChart',[function(){
return{restrict:'E',scope:{data:'='},template:'<div><canvas id="categoryChart" width="400" height="200"></canvas></div>',link:function(scope,element,attrs){
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
const ctx=document.getElementById('categoryChart').getContext('2d');
const labels=newData.map(function(d){return d.category;});
const values=newData.map(function(d){return d.totalAmount;});
new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true}});
}
});
}};
}]);
})();