(function(){
'use strict';
angular.module('spendingAnalytics').directive('categoryChart',[function(){
return{
restrict:'E',
scope:{data:'='},
link:function(scope,element){
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData && newData.length>0){
var labels=newData.map(function(d){return d.category;});
var values=newData.map(function(d){return d.totalAmount;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(chart){chart.destroy();}
chart=new Chart(ctx,{
type:'doughnut',
data:{
labels:labels,
datasets:[{data:values,backgroundColor:colors}]
},
options:{responsive:true,maintainAspectRatio:true,legend:{position:'bottom'}}
});
}
},true);
}
};
}]);
})();