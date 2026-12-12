(function(){
'use strict';
angular.module('analyticsModule').directive('categoryChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{categoryData:'='},
templateUrl:'src/app/analytics/views/category-chart.html',
link:function(scope,element,attrs){
scope.chartId='category-chart-'+Math.random().toString(36).substr(2,9);
scope.$watch('categoryData',function(newVal){
if(newVal&&newVal.length>0){
$timeout(function(){
var ctx=document.getElementById(scope.chartId);
if(ctx){
var labels=newVal.map(function(c){return c.category;});
var data=newVal.map(function(c){return c.totalAmount;});
new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]
},
options:{responsive:true,maintainAspectRatio:false}
});
}
},100);
}
});
}
};
}]);
})();