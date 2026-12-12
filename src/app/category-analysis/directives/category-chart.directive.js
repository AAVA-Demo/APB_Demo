(function(){
'use strict';
angular.module('app.categoryAnalysis').directive('categoryChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{categoryData:'='},
template:'<canvas id="categoryChart"></canvas>',
link:function(scope,element,attrs){
let chart=null;
scope.$watch('categoryData',function(newVal){
if(!newVal||newVal.length===0)return;
$timeout(function(){
const ctx=element.find('canvas')[0].getContext('2d');
const labels=newVal.map(function(c){return c.category;});
const data=newVal.map(function(c){return c.totalSpend;});
const colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{
data:data,
backgroundColor:colors
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
legend:{position:'right'}
}
});
},100);
});
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();